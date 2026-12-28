// Everything the website shows, used by the local server and by the hosted version in api/dashboard.js.
import { CATALOGUE } from './catalogue.js';
import { guideFor, LEGAL } from './guide/index.js';
import { describe } from './rules.js';
import { buildScore } from './score.js';
import { INDUSTRY_OF, TAXONOMY } from './taxonomy.js';

const ENTRIES = new Map(CATALOGUE.map((e) => [`rule:${e.id}`, e]));
// Findings imported from Claude Code before subcategories existed.
const EARLIER_FINDINGS = {
  'cleaning-grading-record-vinyl': 'secondhand', 'help-it-item-sell-unwanted-you': 'secondhand', 'household-outage-pack-preparednes': 'nichestore',
  'career-construction-programme-starter': 'proftraining', 'landlord-organiser-paperwork-small-tenancy': 'propertymgmt',
};

const level = (points, medium, high) => (points >= high ? 'high' : points >= medium ? 'medium' : 'low');

// Adds the classification, profile text and guide when an opportunity is read, so stored data needs no changes.
function profile(o, evidence) {
  const e = ENTRIES.get(o.key) ?? {};
  const sub = e.sub ?? o.sub ?? EARLIER_FINDINGS[o.key];
  const industry = INDUSTRY_OF.get(sub);
  const b = o.breakdown;
  return {
    ...o, evidence,
    industry: industry?.name ?? o.industry, industry_id: industry?.id ?? 'other', sub: industry ? sub : null, sub_name: industry?.subs.find((s) => s.id === sub).name ?? null,
    channel: e.channel ?? null, audience: e.audience ?? null, market: e.market ?? null, model: e.model ?? null,
    skills: e.skills ?? null, expansion: e.expansion ?? null,
    profit: level(b.profit_potential.points, 8, 11), growth: level(b.scalability.points, 5, 8),
    // Many competition-gap points mean little competition.
    competition: { low: 'high', medium: 'medium', high: 'low' }[level(b.competition_gap.points, 8, 12)],
    guide: guideFor(o),
  };
}

// A catalogue entry that no current news item supports. It gets no points for attention in the news.
function suggestion(e) {
  const { scores, ...o } = describe(e, []);
  const { breakdown, total } = buildScore(scores, o.capital_max_eur);
  return profile({ ...o, key: `rule:${e.id}`, why_now: null, countries: [], score: total, breakdown, analyzed_by: null, discovered_at: null, updated_at: null }, 'idea');
}

export function dashboardData(db, nextRun = null) {
  const found = db.latestOpportunities(1000).map((o) => profile(o, 'news'));
  const keys = new Set(found.map((o) => o.key));
  return {
    legal: LEGAL,
    taxonomy: TAXONOMY,
    counts: db.counts(),
    top: [...found].sort((a, b) => b.score - a.score).slice(0, 5),
    latest: found,
    ideas: CATALOGUE.filter((e) => !keys.has(`rule:${e.id}`)).map(suggestion),
    last_run: db.lastRun(),
    last_success: db.lastSuccessfulRun(),
    next_run: nextRun,
  };
}
