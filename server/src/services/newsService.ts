
import Parser from 'rss-parser';
import { createHash } from 'node:crypto';

import { NEWS_SOURCES } from '../config/newsSources.js';

import type {
  NewsArticle,
  NewsSource,
  NewsResponse,
} from '../types/news.js';

const CACHE_TTL = 15 * 60 * 1000;
const MAX_ARTICLES_PER_SOURCE = 20;

const parser = new Parser({
  timeout: 8000,
  headers: {
    'User-Agent': 'DaySpace RSS Reader/1.0',
    Accept: 'application/rss+xml, application/xml, text/xml',
  },
});

let cache: NewsResponse | null = null;
let cacheTimestamp = 0;

let pendingRequest: Promise<NewsResponse> | null = null;

function createArticleId(url: string): string {
  return createHash('sha256')
    .update(url)
    .digest('hex')
    .slice(0, 24);
}

function normalizeUrl(value: string): string | null {
  try {
    const url = new URL(value);

    if (
      url.protocol !== 'https:' &&
      url.protocol !== 'http:'
    ) {
      return null;
    }

    url.hash = '';

    for (const key of Array.from(url.searchParams.keys())) {
      if (
        key.startsWith('utm_') ||
        key === 'fbclid' ||
        key === 'gclid'
      ) {
        url.searchParams.delete(key);
      }
    }

    return url.toString();
  } catch {
    return null;
  }
}

function cleanText(value: string): string {
  return value
    .replace(/<[^>]*>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/\s+/g, ' ')
    .trim();
}

async function fetchSource(
  source: NewsSource
): Promise<NewsArticle[]> {
  const feed = await parser.parseURL(source.url);

  const articles: NewsArticle[] = [];

  for (const item of feed.items) {
    if (!item.title || !item.link) {
      continue;
    }

    const url = normalizeUrl(item.link);

    if (!url) {
      continue;
    }

    const title = cleanText(item.title);

    if (!title) {
      continue;
    }

    const rawDate = item.isoDate || item.pubDate;

    if (!rawDate) {
      continue;
    }

    const publishedDate = new Date(rawDate);

    if (Number.isNaN(publishedDate.getTime())) {
      continue;
    }

    const description = cleanText(
      item.contentSnippet ||
      item.content ||
      ''
    );

    articles.push({
      id: createArticleId(url),
      title,
      description:
        description.length > 300
          ? `${description.slice(0, 300)}…`
          : description,
      source: source.name,
      url,
      category: source.category,
      publishedAt: publishedDate.toISOString(),
    });

    if (articles.length >= MAX_ARTICLES_PER_SOURCE) {
      break;
    }
  }

  return articles;
}

async function refreshNews(): Promise<NewsResponse> {
  const results = await Promise.allSettled(
    NEWS_SOURCES.map((source) => fetchSource(source))
  );

  const articles: NewsArticle[] = [];
  const failedSources: string[] = [];

  results.forEach((result, index) => {
    const source = NEWS_SOURCES[index]!;

    if (result.status === 'fulfilled') {
      articles.push(...result.value);

      console.log(
        `[RSS] ${source.id}: ${result.value.length} articles`
      );
    } else {
      failedSources.push(source.id);

      console.warn(
        `[RSS] ${source.id}: unavailable`,
        result.reason instanceof Error
          ? result.reason.message
          : String(result.reason)
      );
    }
  });

  if (failedSources.length === NEWS_SOURCES.length) {
    if (cache) {
      return {
        ...cache,
        cached: true,
        stale: true,
        failedSources,
      };
    }

    throw new Error('All RSS sources are unavailable');
  }

  const uniqueArticles = Array.from(
    new Map(
      articles.map((article) => [
        article.url,
        article,
      ])
    ).values()
  );

  uniqueArticles.sort(
    (a, b) =>
      new Date(b.publishedAt).getTime() -
      new Date(a.publishedAt).getTime()
  );

  const response: NewsResponse = {
    articles: uniqueArticles,
    updatedAt: new Date().toISOString(),
    cached: false,
    stale: false,
    failedSources,
  };

  cache = response;
  cacheTimestamp = Date.now();

  return response;
}

export async function getNews(): Promise<NewsResponse> {
  const cacheIsValid =
    cache !== null &&
    Date.now() - cacheTimestamp < CACHE_TTL;

  if (cacheIsValid && cache) {
    return {
      ...cache,
      cached: true,
    };
  }

  if (pendingRequest) {
    return pendingRequest;
  }

  pendingRequest = refreshNews().finally(() => {
    pendingRequest = null;
  });

  return pendingRequest;
}
