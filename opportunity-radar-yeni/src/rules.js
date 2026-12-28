// Free local analysis: matches collected items against the catalogue. Nothing leaves this computer.
import { CATALOGUE } from './catalogue.js';

export const RULES_NAME = 'Local rules (no AI)';

const compiled = CATALOGUE.map((entry) => ({
  entry,
  pattern: new RegExp(`(?<![\\p{L}\\p{N}])(?:${entry.signals.join('|')})(?![\\p{L}\\p{N}])`, 'iu'),
}));

// Country names from Node's built-in language data, minus names that are usually something else.
const AMBIGUOUS = new Set(['Chad', 'Georgia', 'Guinea', 'Jordan', 'Jersey', 'Türkiye', 'Turkey']);
const display = new Intl.DisplayNames('en', { type: 'region', fallback: 'none' });
const letters = [...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'];
const names = new Set(letters.flatMap((a) => letters.map((b) => display.of(a + b)))
  .filter((n) => n && !AMBIGUOUS.has(n) && !/Outlying|Pseudo|Unknown|United Nations|Eurozone/.test(n)));
const COUNTRIES = [
  ...[...names].map((n) => [n, new RegExp(`(?<!\\p{L})${n.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?!\\p{L})`, 'u')]),
  ['United Kingdom', /\b(UK|Britain|British|England|Scotland|Wales)\b/],
  ['United States', /\b(US|USA|America)\b|\bU\.S\./],
];
export const findCountries = (text) => [...new Set(COUNTRIES.filter(([, re]) => re.test(text)).map(([n]) => n))];

// Returns [{ entry, sources }] where every source is a collected item containing a signal phrase.
export function matchItems(items) {
  return compiled.flatMap(({ entry, pattern }) => {
    const sources = items.flatMap((i) => {
      const inTitle = pattern.exec(i.title);
      const match = inTitle ?? pattern.exec(i.summary);
      if (!match) return [];
      const quote = inTitle ? i.title : excerpt(i.summary, match.index, match[0].length);
      return [{ source: i.source, title: i.title, url: i.url, quote, signal: match[0].trim(), countries: findCountries(`${i.title} ${i.summary}`) }];
    });
    return sources.length ? [{ entry, sources }] : [];
  });
}

function excerpt(text, index, length) {
  const from = Math.max(0, text.lastIndexOf(' ', Math.max(0, index - 70)) + 1);
  const end = text.indexOf(' ', index + length + 70);
  return text.slice(from, end === -1 ? undefined : end).trim();
}

export function demandPoints(sources) {
  const outlets = new Set(sources.map((s) => s.source)).size;
  return {
    points: Math.min(15, sources.length * 3) + Math.min(10, outlets * 2),
    reason: `Fixed rule: ${sources.length} matching item(s) from ${outlets} source(s). Measures attention in the news, not sales.`,
  };
}

// Builds the full opportunity from a catalogue entry and all evidence gathered so far.
export function describe(entry, sources) {
  const [gap, profit, scale, future] = entry.points;
  const fixed = (points) => ({ points, reason: 'Preset estimate for this type of business.' });
  const countries = [...new Set(sources.flatMap((s) => s.countries))];
  const signals = [...new Set(sources.map((s) => s.signal.toLowerCase()))];
  return {
    name: entry.name,
    description: entry.description,
    problem: entry.problem,
    target_customers: entry.customers,
    industry: entry.industry,
    countries: countries.length ? countries : ['Country not stated in sources'],
    why_now: `Recent items mention ${signals.map((s) => `“${s}”`).join(', ')}. That may point to rising interest. It is a keyword match and does not prove demand, so read the sources.`,
    competitors: entry.competition,
    capital_min_eur: entry.capital[0],
    capital_max_eur: entry.capital[1],
    capital_notes: entry.capital_notes,
    revenue_model: entry.revenue,
    difficulty: entry.difficulty,
    risks: entry.risks,
    sources,
    scores: {
      market_demand: demandPoints(sources), competition_gap: fixed(gap), profit_potential: fixed(profit),
      scalability: fixed(scale), future_relevance: fixed(future),
    },
  };
}
