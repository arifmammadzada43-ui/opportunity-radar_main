// Vercel version of the dashboard API. Data lives in memory and is rebuilt from the news sources.
import { openDb } from '../src/db.js';
import { guideFor, LEGAL } from '../src/guide/index.js';
import { runUpdate } from '../src/pipeline.js';

export const config = { maxDuration: 60 };
const FRESH_MS = 10 * 60_000;
const db = openDb(':memory:');
let updating = null;

export default async function handler(req, res) {
  try {
    const last = db.lastRun();
    if (!last || Date.now() - Date.parse(last.started_at) > FRESH_MS) {
      updating ??= runUpdate(db, 'automatic').finally(() => { updating = null; });
    }
    if (updating) await updating;
    const withGuide = (o) => ({ ...o, guide: guideFor(o) });
    const run = db.lastRun();
    const ok = run?.status === 'success';
    res.setHeader('cache-control', ok ? 'public, max-age=0, s-maxage=600, stale-while-revalidate=86400' : 'no-store');
    res.status(200).json({
      legal: LEGAL,
      counts: db.counts(),
      top: db.topOpportunities(5).map(withGuide),
      latest: db.latestOpportunities(50).map(withGuide),
      last_run: run,
      last_success: db.lastSuccessfulRun(),
      next_run: null,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
}
