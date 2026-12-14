
export type NewsCategory =
  | 'technology'
  | 'science'
  | 'business'
  | 'sports'
  | 'gaming'
  | 'culture'
  | 'world';

export interface NewsSource {
  id: string;
  name: string;
  url: string;
  category: NewsCategory;
}

export interface NewsArticle {
  id: string;
  title: string;
  description: string;
  source: string;
  url: string;
  category: NewsCategory;
  publishedAt: string;
  imageUrl?: string;
}

export interface NewsResponse {
  articles: NewsArticle[];
  updatedAt: string;
  cached: boolean;
  stale: boolean;
  failedSources: string[];
}
