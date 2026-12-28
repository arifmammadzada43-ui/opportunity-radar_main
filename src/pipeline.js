import { collectAll } from './collect.js';
import { MAX_ITEM_AGE_DAYS, MAX_SOURCES_PER_OPPORTUNITY } from './config.js';
import { describe, matchItems, RULES_NAME } from './rules.js';
import { FindingsSchema } from './schema.js';
import { buildScore } from './score.js';

const FILLER = new Set(['a', 'an', 'and', 'for', 'of', 'the', 'to', 'in', 'on', 'with', 'service', 'services', 'business']);
export const nameWords = (name) => [...new Set(
  name.toLowerCase().normalize('NFKD').replace(/\p{M}/gu, '').split(/[^\p{L}\p{N}]+/u)
    .filter((w) => w && !FILLER.has(w)).map((w) => (w.length > 3 ? w.replace(/s$/, '') : w)),
)].sort();

export function isDuplicate(name, existingNames) {
  const a = nameWords(name);
  return existingNames.some((other) => {
    const b = nameWords(other);
    const shared = a.filter((w) => b.includes(w)).length;
    return shared / (new Set([...a, ...b]).size || 1) >= 0.6;
  });
}

const flat = (s) => s.toLowerCase().replace(/[‘’]/g, "'").replace(/[“”]/g, '"').replace(/\s+/g, ' ').trim();

// Checks findings written by Claude Code. Keeps only what can be traced to collected items;
// links always come from our database.
export function validate(candidates, items, existingNames) {
  const byId = new Map(items.map((i) => [i.id, i]));
  const names = [...existingNames];
  const accepted = [];
  for (const { evidence, scores, ...o } of candidates) {
    const sources = new Map();
    for (const { source_id, quote } of evidence) {
      const item = byId.get(source_id);
      const text = flat(quote);
      if (!item || !text || !flat(`${item.title} ${item.summary}`).includes(text)) continue;
      if (!sources.has(item.id)) sources.set(item.id, { source: item.source, title: item.title, url: item.url, quote });
    }
    const key = nameWords(o.name).join('-');
    if (!sources.size || !key || o.capital_min_eur > o.capital_max_eur || isDuplicate(o.name, names)) continue;
    const { breakdown, total } = buildScore(scores, o.capital_max_eur);
    accepted.push({ ...o, key, score: total, breakdown, sources: [...sources.values()] });
    names.push(o.name);
  }
  return accepted;
}

export function importFindings(db, data) {
  const { opportunities } = FindingsSchema.parse(data);
  const items = db.itemsById([...new Set(opportunities.flatMap((o) => o.evidence.map((e) => e.source_id)))]);
  const saved = db.saveOpportunities(validate(opportunities, items, db.opportunityNames()), 'Claude Code (AI, run manually)');
  return { saved, dropped: opportunities.length - saved };
}

// New evidence for a known business type is added to the existing opportunity instead of creating a second one.
export function applyRules(db, items) {
  const findings = matchItems(items).map(({ entry, sources: fresh }) => {
    const key = `rule:${entry.id}`;
    const earlier = db.findOpportunity(key)?.sources ?? [];
    const byUrl = new Map([...fresh, ...earlier].map((s) => [s.url, s]));
    const { scores, ...o } = describe(entry, [...byUrl.values()].slice(0, MAX_SOURCES_PER_OPPORTUNITY));
    const { breakdown, total } = buildScore(scores, o.capital_max_eur);
    return { ...o, key, score: total, breakdown };
  });
  const added = db.saveOpportunities(findings, RULES_NAME, items.map((i) => i.id));
  return { added, updated: findings.length - added };
}

// Collect -> analyse -> store. Every attempt is recorded, including failures.
export async function runUpdate(db, trigger, { collect = collectAll } = {}) {
  const id = db.startRun(trigger);
  if (id === null) return null;
  const result = { status: 'failed', newItems: 0, newOpportunities: 0, sources: [], message: null };
  try {
    for (const { items, ...s } of await collect()) {
      const saved = db.saveItems(s.source, items);
      result.newItems += saved;
      result.sources.push({ ...s, found: items.length, new: saved });
    }
    if (!result.sources.some((s) => s.status === 'ok')) throw new Error('No source could be reached');
    const items = db.pendingItems(MAX_ITEM_AGE_DAYS);
    const { added, updated } = applyRules(db, items);
    result.newOpportunities = added;
    result.status = 'success';
    result.message = `${items.length} new items analysed; ${updated} known opportunities got new evidence`;
  } catch (err) {
    result.message = err.message;
  }
  db.finishRun(id, result);
  return db.getRun(id);
}
