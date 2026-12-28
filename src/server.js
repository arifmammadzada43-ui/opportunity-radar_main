import { readFile } from 'node:fs/promises';
import http from 'node:http';
import { openDb } from './db.js';
import { guideFor, LEGAL } from './guide/index.js';
import { runUpdate } from './pipeline.js';
import { isDue, nextRun, parseTime } from './schedule.js';

const PORT = Number(process.env.PORT || 3000);
// Render sets RENDER=true. Everywhere else the app stays on this computer only, because it has no login.
const PUBLIC = process.env.RENDER === 'true';
const HOST = PUBLIC ? '0.0.0.0' : '127.0.0.1';
const PUBLIC_COOLDOWN_MS = 10 * 60_000; // Visitors can start at most one update per 10 minutes.
const dailyTime = parseTime(process.env.DAILY_RUN_TIME_UTC);
const db = openDb();
const page = new URL('../public/index.html', import.meta.url);

async function update(trigger) {
  try {
    const run = await runUpdate(db, trigger);
    if (run) console.log(`[${run.finished_at}] ${trigger} update: ${run.status}. ${run.message ?? ''}`);
  } catch (err) {
    console.error('Update crashed:', err);
  }
}

if (dailyTime) {
  const tick = () => { if (isDue(db, dailyTime)) update('scheduled'); };
  tick();
  setInterval(tick, 60_000);
}

// Render's free disk is wiped on restart, so collect news again when the database is empty.
if (PUBLIC && !db.lastRun()) update('manual');

const withGuide = (o) => ({ ...o, guide: guideFor(o) });

function dashboard() {
  return {
    legal: LEGAL,
    counts: db.counts(),
    top: db.topOpportunities(5).map(withGuide),
    latest: db.latestOpportunities(50).map(withGuide),
    last_run: db.lastRun(),
    last_success: db.lastSuccessfulRun(),
    next_run: dailyTime ? nextRun(db, dailyTime).toISOString() : null,
  };
}

const json = (res, code, body) => {
  res.writeHead(code, { 'content-type': 'application/json', 'cache-control': 'no-store' });
  res.end(JSON.stringify(body));
};

http.createServer(async (req, res) => {
  try {
    if (!PUBLIC && ![`localhost:${PORT}`, `${HOST}:${PORT}`].includes(req.headers.host)) return json(res, 403, { error: 'Forbidden' });
    const route = `${req.method} ${req.url.split('?')[0]}`;
    if (route === 'GET /') {
      res.writeHead(200, {
        'content-type': 'text/html; charset=utf-8',
        'content-security-policy': "default-src 'self'; style-src 'unsafe-inline'; script-src 'unsafe-inline'; img-src data:",
      });
      return res.end(await readFile(page));
    }
    if (route === 'GET /api/dashboard') return json(res, 200, dashboard());
    if (route === 'POST /api/run') {
      // Browsers cannot send this header from another website, so other sites cannot start updates.
      if (req.headers['x-radar'] !== '1') return json(res, 403, { error: 'Forbidden' });
      const last = db.lastRun();
      if (PUBLIC && last && Date.now() - Date.parse(last.started_at) < PUBLIC_COOLDOWN_MS) return json(res, 202, { started: false });
      if (last?.status !== 'running') update('manual');
      return json(res, 202, { started: true });
    }
    json(res, 404, { error: 'Not found' });
  } catch (err) {
    console.error(err);
    if (!res.headersSent) json(res, 500, { error: 'Server error' });
  }
}).listen(PORT, HOST, () => {
  console.log(`Opportunity Radar: http://localhost:${PORT}`);
  console.log(dailyTime ? `Daily update: ${process.env.DAILY_RUN_TIME_UTC} UTC, while this is running` : 'Daily update: OFF (set DAILY_RUN_TIME_UTC)');
});
