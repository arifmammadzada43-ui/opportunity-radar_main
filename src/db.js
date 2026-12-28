// The only file that talks to the database. To move to Supabase, create the same three
// tables in Postgres and reimplement the functions returned by openDb().
import { mkdirSync } from 'node:fs';
import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { DatabaseSync } from 'node:sqlite';

const DEFAULT_PATH = fileURLToPath(new URL('../data/radar.db', import.meta.url));
const STALE_RUN_MS = 60 * 60_000;

const SCHEMA = `
CREATE TABLE IF NOT EXISTS runs (
  id INTEGER PRIMARY KEY,
  trigger TEXT NOT NULL,
  status TEXT NOT NULL,            -- running | success | failed
  started_at TEXT NOT NULL,
  finished_at TEXT,
  new_items INTEGER NOT NULL DEFAULT 0,
  new_opportunities INTEGER NOT NULL DEFAULT 0,
  sources TEXT NOT NULL DEFAULT '[]',
  message TEXT
);
CREATE TABLE IF NOT EXISTS items (
  id INTEGER PRIMARY KEY,
  source TEXT NOT NULL,
  title TEXT NOT NULL,
  summary TEXT NOT NULL,
  url TEXT NOT NULL UNIQUE,
  published_at TEXT,
  collected_at TEXT NOT NULL,
  analyzed INTEGER NOT NULL DEFAULT 0
);
CREATE TABLE IF NOT EXISTS opportunities (
  id INTEGER PRIMARY KEY,
  dedupe_key TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  score INTEGER NOT NULL,
  capital_max_eur INTEGER NOT NULL,
  discovered_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  analyzed_by TEXT NOT NULL,
  details TEXT NOT NULL            -- JSON: every other field, including resolved sources
);`;

export function openDb(path = process.env.DB_PATH || DEFAULT_PATH) {
  if (path !== ':memory:') mkdirSync(dirname(path), { recursive: true });
  const db = new DatabaseSync(path);
  db.exec('PRAGMA journal_mode = WAL; PRAGMA busy_timeout = 5000;');
  db.exec(SCHEMA);
  const daysAgo = (days) => new Date(Date.now() - days * 86_400_000).toISOString();
  const now = () => new Date().toISOString();
  const toRun = (r) => (r ? { ...r, sources: JSON.parse(r.sources) } : null);
  const toOpportunity = ({ details, dedupe_key, ...row }) => ({ ...JSON.parse(details), ...row, key: dedupe_key });

  function transaction(fn) {
    db.exec('BEGIN IMMEDIATE');
    try {
      const result = fn();
      db.exec('COMMIT');
      return result;
    } catch (err) {
      db.exec('ROLLBACK');
      throw err;
    }
  }

  return {
    close: () => db.close(),

    // Returns null when another update is already in progress, in this process or another one.
    startRun(trigger) {
      return transaction(() => {
        db.prepare(`UPDATE runs SET status = 'failed', finished_at = ?, message = 'Interrupted before finishing'
          WHERE status = 'running' AND started_at < ?`).run(now(), new Date(Date.now() - STALE_RUN_MS).toISOString());
        if (db.prepare("SELECT 1 FROM runs WHERE status = 'running'").get()) return null;
        return Number(db.prepare("INSERT INTO runs (trigger, status, started_at) VALUES (?, 'running', ?)")
          .run(trigger, now()).lastInsertRowid);
      });
    },
    finishRun(id, r) {
      db.prepare(`UPDATE runs SET status = ?, finished_at = ?, new_items = ?, new_opportunities = ?, sources = ?, message = ?
        WHERE id = ?`).run(r.status, now(), r.newItems, r.newOpportunities, JSON.stringify(r.sources), r.message, id);
    },
    getRun: (id) => toRun(db.prepare('SELECT * FROM runs WHERE id = ?').get(id)),
    lastRun: () => toRun(db.prepare('SELECT * FROM runs ORDER BY id DESC LIMIT 1').get()),
    lastSuccessfulRun: () => toRun(db.prepare("SELECT * FROM runs WHERE status = 'success' ORDER BY id DESC LIMIT 1").get()),
    scheduledRunSince: (iso) =>
      Boolean(db.prepare("SELECT 1 FROM runs WHERE trigger = 'scheduled' AND started_at >= ?").get(iso)),

    saveItems(source, items) {
      const insert = db.prepare(`INSERT OR IGNORE INTO items (source, title, summary, url, published_at, collected_at)
        VALUES (?, ?, ?, ?, ?, ?)`);
      return transaction(() => items.reduce((n, i) =>
        n + Number(insert.run(source, i.title, i.summary, i.url, i.published_at, now()).changes), 0));
    },
    pendingItems: (maxAgeDays) => db.prepare(`SELECT id, source, title, summary, url FROM items
      WHERE analyzed = 0 AND collected_at >= ?`).all(daysAgo(maxAgeDays)),
    // Takes the newest item of each source first, so one busy source cannot crowd out the rest.
    // The Google Trends country feeds count as one source, because they are mostly sport and celebrities.
    recentItems: (limit, maxAgeDays) => db.prepare(`
      SELECT id, source, title, summary, url, published_at FROM (
        SELECT *, ROW_NUMBER() OVER (PARTITION BY CASE WHEN source LIKE 'Google Trends%' THEN 'Google Trends' ELSE source END
          ORDER BY COALESCE(published_at, collected_at) DESC) AS place
        FROM items WHERE collected_at >= ?
      ) ORDER BY place, source LIMIT ?`).all(daysAgo(maxAgeDays), limit),
    itemsById: (ids) => {
      const get = db.prepare('SELECT id, source, title, summary, url FROM items WHERE id = ?');
      return ids.map((id) => get.get(id)).filter(Boolean);
    },

    opportunityNames: () => db.prepare('SELECT name FROM opportunities ORDER BY id DESC').all().map((r) => r.name),
    findOpportunity: (key) => {
      const row = db.prepare('SELECT * FROM opportunities WHERE dedupe_key = ?').get(key);
      return row ? toOpportunity(row) : null;
    },
    // New keys are added. Known keys get fresh evidence and score but keep their discovery date.
    // Findings and "these items were analysed" are saved together or not at all.
    saveOpportunities(opportunities, analyzedBy, itemIds = []) {
      const upsert = db.prepare(`INSERT INTO opportunities
        (dedupe_key, name, score, capital_max_eur, discovered_at, updated_at, analyzed_by, details) VALUES (?, ?, ?, ?, ?, ?, ?, ?)
        ON CONFLICT (dedupe_key) DO UPDATE SET score = excluded.score, capital_max_eur = excluded.capital_max_eur,
          updated_at = excluded.updated_at, details = excluded.details`);
      const mark = db.prepare('UPDATE items SET analyzed = 1 WHERE id = ?');
      return transaction(() => {
        const count = () => db.prepare('SELECT COUNT(*) AS n FROM opportunities').get().n;
        const before = count();
        for (const { key, name, score, capital_max_eur, ...details } of opportunities) {
          upsert.run(key, name, score, capital_max_eur, now(), now(), analyzedBy, JSON.stringify(details));
        }
        itemIds.forEach((id) => mark.run(id));
        return count() - before;
      });
    },

    topOpportunities: (n) =>
      db.prepare('SELECT * FROM opportunities ORDER BY score DESC, id DESC LIMIT ?').all(n).map(toOpportunity),
    latestOpportunities: (n) => db.prepare('SELECT * FROM opportunities ORDER BY id DESC LIMIT ?').all(n).map(toOpportunity),
    counts: () => ({ ...db.prepare(`SELECT
      (SELECT COUNT(*) FROM opportunities) AS opportunities,
      (SELECT COUNT(*) FROM opportunities WHERE capital_max_eur < 1000) AS under_1000,
      (SELECT COUNT(*) FROM items) AS items`).get() }),
  };
}
