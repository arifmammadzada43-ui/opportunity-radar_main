# Opportunity Radar

Collects public business and technology news, finds low-cost business opportunities in it, scores them and shows them on a local dashboard. It costs nothing to run: no paid services, no accounts and no keys.

## Start

Requires Node.js 22.13 or later.

1. Run `npm install`.
2. Run `npm start`, open http://localhost:3000 and press **Update now**.

## How opportunities are found

**Local rules (automatic).** Collected items are matched against the business types in `src/catalogue.js`. It only recognises types in that list and matches phrases, not meaning, so read the linked sources. Add your own types there.

**Claude Code (optional, manual).** Open this folder in Claude Code and ask it to "analyse the radar items". This can find ideas outside the catalogue. It counts towards the usage limits of your existing plan. Keep any pay-as-you-go extra usage switched off in your Claude settings, and do not set an Anthropic API key, if you want no possibility of charges. The app never starts Claude Code itself.

## Industries

`src/taxonomy.js` lists industries and subcategories; add new ones there. `src/library.js` holds opportunity profiles written with AI for subcategories the original catalogue did not cover. The website marks an opportunity as **seen in the news** only when current items match it. All others are shown as **AI suggestions**. Neither label means the market has been verified.

## How to start and legal guide

Each opportunity has three tabs: **Business Opportunity**, **How to Start** and **Legal Requirements** (Azerbaijan, Germany and a comparison).

- Start plans are in `src/guide/start.js`. They are suggestions and estimates.
- Legal facts are in `src/guide/legal.js`. Each shows whether it is confirmed, our advice, to be confirmed by an expert, or unclear, with source link and the date it was checked. It is general information, not legal advice.
- **Legal facts do not update themselves.** Ask Claude Code to "check the legal facts", at least every January, when tax rules usually change.
- The comparison follows fixed rules in `src/guide/index.js`.

## Daily updates

Off until you choose one:

- Set `DAILY_RUN_TIME_UTC=06:10` in `.env`. Runs once a day while `npm start` is running, and catches up if started later that day.
- Or have cron run `npm run daily`. The dashboard shows its results but not its schedule.

## Sources

| Source | Access |
|---|---|
| Hacker News | Official public API, no key |
| News RSS feeds | Public, no key. List in `src/config.js` |
| Google Trends | Public "Trending now" RSS export, no key |
| Reddit | Off. Free, needs an approved OAuth app: `REDDIT_CLIENT_ID`, `REDDIT_CLIENT_SECRET` |
| Product Hunt | Off. Free, needs a developer token: `PRODUCT_HUNT_TOKEN` |

Only headline, summary (up to 600 characters) and link are stored. Reddit, Product Hunt and some publishers restrict commercial use, so check their terms before turning this into a commercial product.

## What is checked and what is estimated

- **Facts:** links, titles and quotes come from collected items.
- **Formula:** demand points count matching items and sources (news attention, not sales). Startup cost points follow a fixed rule. See `src/rules.js` and `src/score.js`.
- **Estimates:** starting capital, competition gap, profit, scalability, future relevance, risks and competitor types are presets per business type, or AI estimates for Claude Code findings.

## Data

Stored in `data/radar.db` (SQLite). All database code is in `src/db.js`; moving to Supabase means recreating its three tables and reimplementing that file.

`npm test` runs the tests with made-up data in a temporary in-memory database.
