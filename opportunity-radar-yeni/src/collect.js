import { XMLParser } from 'fast-xml-parser';
import { MAX_PUBLISHED_AGE_DAYS, RSS_FEEDS, SUBREDDITS, TRENDS_COUNTRIES } from './config.js';

const UA = 'opportunity-radar/1.0';
const xml = new XMLParser({ ignoreAttributes: false, attributeNamePrefix: '@', parseTagValue: false });
const regionName = new Intl.DisplayNames('en', { type: 'region' });
const list = (v) => (v == null ? [] : Array.isArray(v) ? v : [v]);
const str = (v) => (v == null ? '' : typeof v === 'object' ? String(v['#text'] ?? '') : String(v));

const ENTITIES = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' };
const decode = (s) => s
  .replace(/&#(x[0-9a-f]+|\d+);/gi, (m, n) => {
    const code = /^x/i.test(n) ? parseInt(n.slice(1), 16) : Number(n);
    return code > 0 && code <= 0x10ffff ? String.fromCodePoint(code) : '';
  })
  .replace(/&(amp|lt|gt|quot|apos|nbsp);/g, (_, n) => ENTITIES[n]);

export function cleanText(value, max = 600) {
  const text = decode(decode(str(value)).replace(/<[^>]*>/g, ' ')).replace(/\s+/g, ' ').trim();
  return text.length > max ? `${text.slice(0, max)}…` : text;
}

async function request(url, options = {}) {
  let res;
  try {
    res = await fetch(url, {
      ...options,
      headers: { 'user-agent': UA, ...options.headers },
      signal: AbortSignal.timeout(20_000),
    });
  } catch (err) {
    throw new Error(`${new URL(url).host}: ${err.cause?.message || err.message}`);
  }
  if (!res.ok) throw new Error(`${new URL(url).host}: HTTP ${res.status}`);
  return res;
}
const getJson = async (url, options) => (await request(url, options)).json();
const getXml = async (url) => xml.parse(await (await request(url)).text());

function toIso(value) {
  const d = new Date(value);
  return value && !Number.isNaN(d.getTime()) ? d.toISOString() : null;
}

export async function hackerNews() {
  const base = 'https://hacker-news.firebaseio.com/v0';
  const lists = await Promise.all(['topstories', 'askstories', 'showstories'].map((l) => getJson(`${base}/${l}.json`)));
  const ids = [...new Set(lists.flatMap((l) => l.slice(0, 25)))];
  const stories = await Promise.allSettled(ids.map((id) => getJson(`${base}/item/${id}.json`)));
  return stories
    .map((r) => r.value)
    .filter((s) => s?.title && !s.dead && !s.deleted)
    .map((s) => ({
      title: cleanText(s.title),
      summary: cleanText(s.text),
      url: `https://news.ycombinator.com/item?id=${s.id}`,
      published_at: toIso(s.time * 1000),
    }));
}

export function parseFeed(doc) {
  const entries = [...list(doc.rss?.channel?.item), ...list(doc.feed?.entry), ...list(doc['rdf:RDF']?.item)];
  return entries.map((e) => {
    const atom = list(e.link).find((l) => l?.['@href'] && (l['@rel'] ?? 'alternate') === 'alternate');
    return {
      title: cleanText(e.title),
      summary: cleanText(e.description ?? e.summary),
      url: atom ? atom['@href'] : str(list(e.link)[0]).trim(),
      published_at: toIso(str(e.pubDate ?? e.published ?? e.updated ?? e['dc:date'])),
    };
  });
}

// Google has no open Trends API; this is the RSS export offered on its public "Trending now" page.
// The feed's own item link is generic, so we cite the news article the feed gives for the trend.
export function parseTrends(doc, geo) {
  return list(doc.rss?.channel?.item).flatMap((e) => {
    const news = list(e['ht:news_item'])[0];
    if (!news?.['ht:news_item_url']) return [];
    const traffic = cleanText(e['ht:approx_traffic']);
    return [{
      title: `Trending search in ${regionName.of(geo)}: ${cleanText(e.title)}`,
      summary: `Related article: ${cleanText(news['ht:news_item_title'])}.${traffic ? ` Approximate searches: ${traffic}.` : ''}`,
      url: str(news['ht:news_item_url']).trim(),
      published_at: toIso(str(e.pubDate)),
    }];
  });
}

async function reddit() {
  const auth = Buffer.from(`${process.env.REDDIT_CLIENT_ID}:${process.env.REDDIT_CLIENT_SECRET}`).toString('base64');
  const { access_token: token } = await getJson('https://www.reddit.com/api/v1/access_token', {
    method: 'POST',
    headers: { authorization: `Basic ${auth}` },
    body: new URLSearchParams({ grant_type: 'client_credentials' }),
  });
  if (!token) throw new Error('Reddit did not return an access token');
  const data = await getJson(`https://oauth.reddit.com/r/${SUBREDDITS.join('+')}/top?t=day&limit=50&raw_json=1`, {
    headers: { authorization: `Bearer ${token}` },
  });
  return data.data.children.map(({ data: p }) => ({
    title: cleanText(p.title),
    summary: cleanText(p.selftext),
    url: `https://www.reddit.com${p.permalink}`,
    published_at: toIso(p.created_utc * 1000),
  }));
}

async function productHunt() {
  const query = '{ posts(first: 30, order: RANKING) { nodes { name tagline description url createdAt } } }';
  const body = await getJson('https://api.producthunt.com/v2/api/graphql', {
    method: 'POST',
    headers: { authorization: `Bearer ${process.env.PRODUCT_HUNT_TOKEN}`, 'content-type': 'application/json' },
    body: JSON.stringify({ query }),
  });
  if (body.errors?.length) throw new Error(`Product Hunt: ${body.errors[0].message ?? body.errors[0].error}`);
  return body.data.posts.nodes.map((p) => ({
    title: cleanText(`${p.name}: ${p.tagline}`),
    summary: cleanText(p.description),
    url: p.url,
    published_at: toIso(p.createdAt),
  }));
}

export function buildSources(env = process.env) {
  return [
    { name: 'Hacker News', fetch: hackerNews },
    ...RSS_FEEDS.map((f) => ({ name: f.name, fetch: async () => parseFeed(await getXml(f.url)) })),
    ...TRENDS_COUNTRIES.map((geo) => ({
      name: `Google Trends ${geo}`,
      fetch: async () => parseTrends(await getXml(`https://trends.google.com/trending/rss?geo=${geo}`), geo),
    })),
    {
      name: 'Reddit',
      fetch: reddit,
      missing: env.REDDIT_CLIENT_ID && env.REDDIT_CLIENT_SECRET ? null : 'Needs REDDIT_CLIENT_ID and REDDIT_CLIENT_SECRET',
    },
    { name: 'Product Hunt', fetch: productHunt, missing: env.PRODUCT_HUNT_TOKEN ? null : 'Needs PRODUCT_HUNT_TOKEN' },
  ];
}

// One failing source never stops the others.
export async function collectAll(sources = buildSources()) {
  return Promise.all(sources.map(async (s) => {
    if (s.missing) return { source: s.name, status: 'not_configured', detail: s.missing, items: [] };
    try {
      const found = (await s.fetch()).filter((i) => i.title && /^https?:\/\//.test(i.url));
      if (!found.length) return { source: s.name, status: 'failed', detail: 'Returned no usable items', items: [] };
      const cutoff = Date.now() - MAX_PUBLISHED_AGE_DAYS * 86_400_000;
      const items = found.filter((i) => !i.published_at || Date.parse(i.published_at) >= cutoff);
      return { source: s.name, status: 'ok', detail: null, items };
    } catch (err) {
      return { source: s.name, status: 'failed', detail: err.message, items: [] };
    }
  }));
}
