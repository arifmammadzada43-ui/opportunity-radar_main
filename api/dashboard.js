// Vercel version of the dashboard API. Data lives in memory and is rebuilt from the news sources.
import { dashboardData } from '../src/dashboard.js';
import { openDb } from '../src/db.js';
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
    const ok = db.lastRun()?.status === 'success';
    res.setHeader('cache-control', ok ? 'public, max-age=0, s-maxage=600, stale-while-revalidate=86400' : 'no-store');
    res.status(200).json(dashboardData(db));
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
}
