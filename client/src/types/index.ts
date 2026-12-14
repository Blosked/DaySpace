
export type NewsCategory =
  | 'technology'
  | 'science'
  | 'business'
  | 'sports'
  | 'gaming'
  | 'culture'
  | 'world';

export interface UserProfile {
  name: string;
  birthDate: string;
  interests: NewsCategory[];
}

export interface Habit {
  id: string;
  title: string;
  createdAt: string;
  archivedAt?: string;
}

export interface HabitCompletion {
  habitId: string;
  date: string;
  completed: boolean;
}

export interface DailyActivity {
  date: string;
  tarotCardId?: string;
  diceRoll?: number;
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

export interface NewsFeedback {
  articleId: string;
  category: NewsCategory;
  value: 1 | -1;
  createdAt: string;
}

export interface RankedNewsArticle extends NewsArticle {
  score: number;
  interestScore: number;
  adaptationScore: number;
  freshnessScore: number;
}

export interface NewsResponse {
  articles: NewsArticle[];
  updatedAt: string;
  cached: boolean;
  stale: boolean;
  failedSources: string[];
}