
import type {
  NewsArticle,
  NewsCategory,
  NewsFeedback,
  RankedNewsArticle,
} from '../types';

import { NEWS_CATEGORIES } from '../data/categories';

import {
  RECOMMENDATION_CONFIG as CONFIG,
} from '../data/recommendationConfig';

export type CategoryWeights = Record<
  NewsCategory,
  number
>;

export function getCategoryWeights(
  feedback: Record<string, NewsFeedback>
): CategoryWeights {
  const weights = Object.fromEntries(
    NEWS_CATEGORIES.map((category) => [
      category.value,
      0,
    ])
  ) as CategoryWeights;

  for (const item of Object.values(feedback)) {
    if (!Object.hasOwn(weights, item.category)) {
      continue;
    }

    if (item.value === 1) {
      weights[item.category] +=
        CONFIG.positiveFeedbackWeight;
    }

    if (item.value === -1) {
      weights[item.category] +=
        CONFIG.negativeFeedbackWeight;
    }
  }

  for (const category of NEWS_CATEGORIES) {
    weights[category.value] = Math.max(
      CONFIG.minAdaptationWeight,
      Math.min(
        CONFIG.maxAdaptationWeight,
        weights[category.value]
      )
    );
  }

  return weights;
}

export function getFreshnessScore(
  publishedAt: string,
  now = Date.now()
): number {
  const timestamp = new Date(
    publishedAt
  ).getTime();

  if (!Number.isFinite(timestamp)) {
    return 0;
  }

  const hours =
    (now - timestamp) / (1000 * 60 * 60);

  if (hours < 0) {
    return 0;
  }

  if (hours < 24) {
    return CONFIG.freshness.last24Hours;
  }

  if (hours < 72) {
    return CONFIG.freshness.last72Hours;
  }

  if (hours < 168) {
    return CONFIG.freshness.last7Days;
  }

  return CONFIG.freshness.older;
}

export function rankNews(
  articles: NewsArticle[],
  interests: NewsCategory[],
  feedback: Record<string, NewsFeedback>,
  now = Date.now()
): RankedNewsArticle[] {
  const weights = getCategoryWeights(feedback);

  return articles
    .map((article): RankedNewsArticle => {
      const interestScore = interests.includes(
        article.category
      )
        ? CONFIG.interestBonus
        : 0;

      const adaptationScore =
        weights[article.category] ?? 0;

      const freshnessScore = getFreshnessScore(
        article.publishedAt,
        now
      );

      return {
        ...article,

        interestScore,
        adaptationScore,
        freshnessScore,

        score:
          interestScore +
          adaptationScore +
          freshnessScore,
      };
    })
    .sort((a, b) => {
      if (a.score !== b.score) {
        return b.score - a.score;
      }

      const dateDifference =
        new Date(b.publishedAt).getTime() -
        new Date(a.publishedAt).getTime();

      return dateDifference ||
        a.id.localeCompare(b.id);
    });
}


export function diversifyNews(
  articles: RankedNewsArticle[]
): RankedNewsArticle[] {
  const remaining = [...articles];
  const result: RankedNewsArticle[] = [];

  const categoryCounts = new Map<
    NewsCategory,
    number
  >();

  let lastCategory: NewsCategory | null = null;
  let consecutiveCount = 0;

  const config = CONFIG.diversity;

  while (remaining.length > 0) {


    let candidates = remaining.filter(
      (article) =>
        article.category !== lastCategory ||
        consecutiveCount <
          config.maxConsecutiveCategory
    );

    // Если осталась только одна категория,
    // не исключаем её из выдачи.
    if (candidates.length === 0) {
      candidates = remaining;
    }

    // Периодически показываем новости
    // за пределами выбранных интересов.

    let bestArticle = candidates[0]!;
    let bestScore = -Infinity;

    for (const article of candidates) {
      const categoryCount =
        categoryCounts.get(article.category) ?? 0;

      const consecutivePenalty =
        article.category === lastCategory
          ? config.consecutiveCategoryPenalty
          : 0;

      const frequencyPenalty =
        categoryCount *
        config.categoryFrequencyPenalty;

      const adjustedScore =
        article.score -
        consecutivePenalty -
        frequencyPenalty;

      if (adjustedScore > bestScore) {
        bestScore = adjustedScore;
        bestArticle = article;
      }
    }

    result.push(bestArticle);

    const index = remaining.indexOf(bestArticle);

    remaining.splice(index, 1);

    categoryCounts.set(
      bestArticle.category,
      (categoryCounts.get(bestArticle.category) ?? 0) + 1
    );

    if (lastCategory === bestArticle.category) {
      consecutiveCount++;
    } else {
      lastCategory = bestArticle.category;
      consecutiveCount = 1;
    }
  }

  return result;
}



export function getPersonalNews(
  articles: RankedNewsArticle[],
  interests: NewsCategory[],
  feedback: Record<string, NewsFeedback> = {}
): RankedNewsArticle[] {
  const personalArticles = articles.filter(
    (article) => {
      const isRelevant =
        interests.includes(article.category) ||
        article.adaptationScore > 0;

      const isRated = Boolean(
        feedback[article.id]
      );

      return isRelevant && !isRated;
    }
  );

  return diversifyNews(personalArticles);
}

