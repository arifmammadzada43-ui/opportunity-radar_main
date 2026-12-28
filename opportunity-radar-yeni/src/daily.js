// One update, for a system scheduler such as cron. Exits with an error code if it did not succeed.
import { openDb } from './db.js';
import { runUpdate } from './pipeline.js';

const db = openDb();
const run = await runUpdate(db, 'command');
if (!run) console.error('Another update is already running.');
else {
  for (const s of run.sources) console.log(`${s.status.padEnd(15)} ${s.source}: ${s.detail ?? `${s.found} items, ${s.new} new`}`);
  console.log(`\n${run.status}: ${run.new_items} new items, ${run.new_opportunities} new opportunities. ${run.message ?? ''}`);
}
db.close();
process.exitCode = run?.status === 'success' ? 0 : 1;
