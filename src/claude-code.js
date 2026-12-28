// Optional, manual: hands collected items to a Claude Code session and imports its findings.
// This script only reads and writes local files. It never calls an AI service.
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { MAX_ITEM_AGE_DAYS, MAX_ITEMS_FOR_CLAUDE } from './config.js';
import { openDb } from './db.js';
import { importFindings } from './pipeline.js';

const file = (name) => fileURLToPath(new URL(`../data/${name}`, import.meta.url));
const db = openDb();
if (process.argv[2] === 'export') {
  const items = db.recentItems(MAX_ITEMS_FOR_CLAUDE, MAX_ITEM_AGE_DAYS);
  writeFileSync(file('for-claude.json'), JSON.stringify({ existing_opportunities: db.opportunityNames(), items }, null, 1));
  console.log(`${items.length} items written to data/for-claude.json`);
} else {
  const r = importFindings(db, JSON.parse(readFileSync(file('from-claude.json'), 'utf8')));
  console.log(`${r.saved} opportunities saved, ${r.dropped} dropped as duplicate or unsupported`);
}
db.close();
