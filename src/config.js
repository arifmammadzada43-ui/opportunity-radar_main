// Everything you are likely to want to tune lives here.
export const MAX_ITEMS_FOR_CLAUDE = 120; // Only for the optional manual export
export const MAX_ITEM_AGE_DAYS = 7;
export const MAX_SOURCES_PER_OPPORTUNITY = 12;

// Public feeds published by the outlets themselves. Only headline, summary and link are stored.
export const RSS_FEEDS = [
  { name: 'BBC Business', url: 'https://feeds.bbci.co.uk/news/business/rss.xml' },
  { name: 'The Guardian Business', url: 'https://www.theguardian.com/uk/business/rss' },
  { name: 'NYT Small Business', url: 'https://rss.nytimes.com/services/xml/rss/nyt/SmallBusiness.xml' },
  { name: 'TechCrunch', url: 'https://techcrunch.com/feed/' },
  { name: 'Rest of World', url: 'https://restofworld.org/feed/latest' },
  { name: 'UN News: Economic Development', url: 'https://news.un.org/feed/subscribe/en/news/topic/economic-development/feed/rss.xml' },
  { name: 'Retail Dive', url: 'https://www.retaildive.com/feeds/news/' },
  { name: 'Manufacturing Dive', url: 'https://www.manufacturingdive.com/feeds/news/' },
];

// Older articles that a feed still lists are ignored.
export const MAX_PUBLISHED_AGE_DAYS = 30;

export const TRENDS_COUNTRIES = ['US', 'GB', 'DE', 'IN', 'BR', 'NG', 'ID', 'MX'];
export const SUBREDDITS = ['Entrepreneur', 'smallbusiness', 'sweatystartup', 'SideProject'];
