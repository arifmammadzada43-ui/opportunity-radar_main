// Joins an opportunity with its start plan, legal topics and country comparison when it is read,
// so stored opportunities need no changes and always show the current guide.
import { COUNTRIES, SOURCES, TOPICS } from './legal.js';
import { LIBRARY } from '../library.js';
import { GENERAL, START } from './start.js';

export const LEGAL = { countries: COUNTRIES, sources: SOURCES, topics: TOPICS };

const CLIENTS = { b2b: 'businesses', b2c: 'consumers', both: 'mixed' };
// Library entries have their own steps, skills and costs. The rest of their plan is the general template.
const PARTIAL = new Map(LIBRARY.map((e) => [e.id, { ...GENERAL, clients: CLIENTS[e.audience], topics: e.topics, steps: e.steps, needs: e.skills, monthly: e.monthly, monthly_notes: e.monthly_notes }]));

export function guideFor(o) {
  const id = o.key.replace(/^rule:/, '');
  const partial = PARTIAL.get(id);
  const plan = START[id] ?? START[`key:${o.key}`] ?? o.start_guide ?? partial;
  const { kind, clients, topics, ...start } = plan ?? GENERAL;
  return { specific: Boolean(plan), partial: Boolean(partial) && plan === partial, start, topics, comparison: compare(kind, clients, topics) };
}

// Fixed rules on top of the facts in legal.js. No number here is invented: where a figure is unknown, it says so.
export function compare(kind, clients, topics) {
  const levels = (c) => (topics ?? []).map((t) => TOPICS[t][c].level);
  const complexity = (c) => {
    if (!topics) return { label: 'Not assessed', text: 'Business-specific permits have not been researched for this opportunity.' };
    const l = levels(c);
    const names = (test) => topics.filter((t) => test(TOPICS[t][c].level)).map((t) => TOPICS[t].label.toLowerCase()).join(', ');
    if (l.includes(2)) return { label: 'Higher', text: `A permit, qualification or strict legal limit may apply: ${names((x) => x === 2)}.` };
    if (l.includes(null)) return { label: 'Unclear', text: `Open question to settle first: ${names((x) => x === null)}.` };
    if (l.includes(1) || c === 'DE') return { label: 'Medium', text: l.includes(1) ? `Extra registration or limits: ${names((x) => x === 1)}.` : 'No special permit found, but several offices must be told.' };
    return { label: 'Lower', text: 'One main registration and no special permit found in the sources we read.' };
  };
  const az = complexity('AZ');
  const de = complexity('DE');
  const permits = (c, x) => (topics?.length ? x.text : topics ? 'No business-specific permit topic was identified. Confirm with the authority.' : x.text) + (c === 'DE' ? ' Non-EU citizens also need a residence title that allows self-employment.' : ' Foreigners also need the right to stay.');

  const azTax = {
    consumers: 'Simplified tax of 2% of turnover may be possible up to 200,000 AZN if you meet the conditions.',
    businesses: 'Selling services mainly to registered companies normally rules out the 2% simplified tax. Ask which regime applies.',
    mixed: 'The 2% simplified tax may be possible for public customers. Service sales to registered companies may be at most 30%.',
  }[clients] ?? 'The tax regime depends on who your customers are.';
  const deClass = {
    trade: 'Likely a trade: notify the Gewerbeamt, then send tax details to the Finanzamt.',
    freelance_possible: 'Could be freelance or a trade. Ask the Finanzamt first. Freelancers notify only the Finanzamt, trades also the Gewerbeamt.',
  }[kind] ?? 'Ask the Finanzamt whether this is a trade or freelance work.';

  const rows = [
    ['Legal complexity', `${az.label}. ${az.text}`, `${de.label}. ${de.text}`],
    ['Registration', 'Taxpayer number (VÖEN) before starting, online or in person.', `${deClass} Notify the accident insurer within a week.`],
    ['Official setup costs', 'Individual registration is free. An LLC registered online has no state fee.', 'The trade registration fee is set locally and was not confirmed. A GmbH needs €25,000 capital, a UG at least €1 plus notary and register costs.'],
    ['Tax', azTax, 'Small-business rule: no VAT up to €25,000 last year and €100,000 this year. Income tax applies above the yearly allowance.' + (kind === 'freelance_possible' ? ' No trade tax if classed as freelance.' : ' Trade tax only above €24,500 yearly trade income.')],
    ['Fixed contributions', 'By our calculation at least 95 AZN a month from January 2027 for social and medical insurance, unless a fixed-payment occupation applies.', 'Health insurance, even with low income. Ask your insurer for the amount.'],
    ['Licences and permits', permits('AZ', az), permits('DE', de)],
    ['Entry barriers', 'Contributions are due from the start. Published 2027 guidance is still incomplete.', 'More offices, health insurance costs, written permission for many non-EU citizens, stricter advertising and data rules.'],
    ['Advantages', 'Free registration with one main office and low known minimum contributions.', 'Clear published laws and a VAT exemption for small businesses.'],
    ['Disadvantages', 'Less clear guidance on some activities. The minimum contributions apply even in weak months.', 'Higher fixed costs and more paperwork before the first sale.'],
  ].map(([label, AZ, DE]) => ({ label, AZ, DE }));
  return { AZ: az, DE: de, rows, verdict: verdict(topics, levels, az, de) };
}

function verdict(topics, levels, az, de) {
  const limit = ' This compares legal effort only, not demand or income. It assumes you may live and be self-employed there, so test where that is already true.';
  if (!topics) return { country: null, text: 'Not assessed. General registration looks simpler in Azerbaijan, but business-specific permits were not researched.' + limit };
  const rank = (c) => Math.max(0, ...levels(c).map((l) => l ?? 1.5));
  // An unanswered legal question can never win the comparison.
  if (levels('AZ').includes(null)) {
    return { country: null, text: `No clear winner. General registration is simpler in Azerbaijan, but something there is not clear yet. ${az.text} In Germany: ${de.text}` + limit };
  }
  if (rank('AZ') <= rank('DE')) {
    return { country: 'AZ', text: `Azerbaijan may be easier for a first test: one free registration and lower known fixed costs. In Germany: ${de.text}` + limit };
  }
  return { country: 'DE', text: `Germany may be easier for a first test on this point. In Azerbaijan: ${az.text}` + limit };
}
