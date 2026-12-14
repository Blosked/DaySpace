
import { describe, expect, it } from 'vitest';

import {
  getCategoryWeights,
  getFreshnessScore,
  rankNews,
  diversifyNews,
  getPersonalNews,
} from './recommendations';

import type {
  NewsArticle,
  NewsFeedback,
} from '../types';

const NOW = new Date(
  '2026-12-14T12:00:00Z'
).getTime();

function createFeedback(
  id: string,
  value: 1 | -1
): NewsFeedback {
  return {
    articleId: id,
    category: 'technology',
    value,
    createdAt: new Date(NOW).toISOString(),
  };
}

const articles: NewsArticle[] = [
  {
    id: 'tech-1',
    title: 'Technology news',
    description: '',
    source: 'Test source',
    url: 'https://example.com/tech',
    category: 'technology',
    publishedAt: '2026-12-14T10:00:00Z',
  },
  {
    id: 'science-1',
    title: 'Science news',
    description: '',
    source: 'Test source',
    url: 'https://example.com/science',
    category: 'science',
    publishedAt: '2026-12-14T10:00:00Z',
  },
];

describe('getCategoryWeights', () => {
  it('starts with zero category weights', () => {
    const weights = getCategoryWeights({});

    expect(
      Object.values(weights).every(
        (weight) => weight === 0
      )
    ).toBe(true);
  });

  it('increases weight after positive feedback', () => {
    const weights = getCategoryWeights({
      first: createFeedback('first', 1),
    });

    expect(weights.technology).toBe(2);
  });

  it('decreases weight after negative feedback', () => {
    const weights = getCategoryWeights({
      first: createFeedback('first', -1),
    });

    expect(weights.technology).toBe(-2);
  });

  it('combines positive and negative feedback', () => {
    const weights = getCategoryWeights({
      first: createFeedback('first', 1),
      second: createFeedback('second', -1),
    });

    expect(weights.technology).toBe(0);
  });

  it('limits maximum category weight', () => {
    const feedback = Object.fromEntries(
      Array.from({ length: 10 }, (_, index) => [
        String(index),
        createFeedback(String(index), 1),
      ])
    );

    expect(
      getCategoryWeights(feedback).technology
    ).toBe(10);
  });

  it('limits minimum category weight', () => {
    const feedback = Object.fromEntries(
      Array.from({ length: 10 }, (_, index) => [
        String(index),
        createFeedback(String(index), -1),
      ])
    );

    expect(
      getCategoryWeights(feedback).technology
    ).toBe(-10);
  });
});

describe('getFreshnessScore', () => {
  it('rewards recent publications', () => {
    expect(
      getFreshnessScore(
        '2026-12-14T10:00:00Z',
        NOW
      )
    ).toBe(3);
  });

  it('returns 2 for publications aged 24-72 hours', () => {
    expect(
      getFreshnessScore(
        '2026-12-12T12:00:00Z',
        NOW
      )
    ).toBe(2);
  });

  it('returns 1 for publications aged 3-7 days', () => {
    expect(
      getFreshnessScore(
        '2026-12-09T12:00:00Z',
        NOW
      )
    ).toBe(1);
  });

  it('returns zero for old publications', () => {
    expect(
      getFreshnessScore(
        '2026-12-01T10:00:00Z',
        NOW
      )
    ).toBe(0);
  });

  it('handles invalid dates', () => {
    expect(
      getFreshnessScore('invalid', NOW)
    ).toBe(0);
  });

  it('does not reward future publications', () => {
    expect(
      getFreshnessScore(
        '2026-12-15T12:00:00Z',
        NOW
      )
    ).toBe(0);
  });
});

describe('rankNews', () => {
  it('prioritizes selected interests', () => {
    const ranked = rankNews(
      articles,
      ['technology'],
      {},
      NOW
    );

    expect(ranked[0]?.id).toBe('tech-1');
    expect(ranked[0]?.score).toBe(8);
  });

  it('changes ranking after negative feedback', () => {
    const feedback = {
      first: createFeedback('first', -1),
      second: createFeedback('second', -1),
      third: createFeedback('third', -1),
    };

    const ranked = rankNews(
      articles,
      ['technology'],
      feedback,
      NOW
    );

    expect(ranked[0]?.id).toBe('science-1');
  });

  it('explains the resulting score', () => {
    const ranked = rankNews(
      articles,
      ['technology'],
      {
        first: createFeedback('first', 1),
      },
      NOW
    );

    expect(ranked[0]).toMatchObject({
      interestScore: 5,
      adaptationScore: 2,
      freshnessScore: 3,
      score: 10,
    });
  });

  it('does not mutate original articles', () => {
    const snapshot = JSON.stringify(articles);

    rankNews(
      articles,
      ['technology'],
      {},
      NOW
    );

    expect(
      JSON.stringify(articles)
    ).toBe(snapshot);
  });

  it('handles empty article lists', () => {
    expect(
      rankNews([], [], {}, NOW)
    ).toEqual([]);
  });
});

describe('diversifyNews', () => {
  const sourceArticles: NewsArticle[] = [
    ...Array.from({ length: 6 }, (_, index) => ({
      ...articles[0]!,
      id: `tech-${index}`,
    })),
    ...Array.from({ length: 6 }, (_, index) => ({
      ...articles[1]!,
      id: `science-${index}`,
    })),
  ];

  it('diversifies categories in the feed', () => {
    const ranked = rankNews(
      sourceArticles,
      ['technology', 'science'],
      {},
      NOW
    );

    const result = diversifyNews(ranked);

    const firstPage = result.slice(0, 6);

    const categories = new Set(
      firstPage.map((article) => article.category)
    );

    expect(categories.size).toBe(2);
  });

  it('preserves all articles without duplicates', () => {
    const ranked = rankNews(
      sourceArticles,
      [],
      {},
      NOW
    );

    const result = diversifyNews(ranked);

    expect(result).toHaveLength(ranked.length);

    expect(
      new Set(result.map((article) => article.id)).size
    ).toBe(ranked.length);
  });

  it('handles a single category', () => {
    const ranked = rankNews(
      sourceArticles.filter(
        (article) =>
          article.category === 'technology'
      ),
      [],
      {},
      NOW
    );

    expect(diversifyNews(ranked))
      .toHaveLength(6);
  });

  it('handles empty article lists', () => {
    expect(diversifyNews([])).toEqual([]);
  });

  it('produces deterministic results', () => {
    const ranked = rankNews(
      sourceArticles,
      ['technology'],
      {},
      NOW
    );

    expect(
      diversifyNews(ranked)
    ).toEqual(
      diversifyNews(ranked)
    );
  });

  it('limits consecutive categories when alternatives exist', () => {
    const ranked = rankNews(
      sourceArticles,
      ['technology'],
      {},
      NOW
    );

    const result = diversifyNews(ranked);

    const firstPage = result.slice(0, 6);

    for (let i = 2; i < firstPage.length; i++) {
      const threeInRow =
        firstPage[i]?.category ===
          firstPage[i - 1]?.category &&
        firstPage[i]?.category ===
          firstPage[i - 2]?.category;

      expect(threeInRow).toBe(false);
    }
  });


describe('getPersonalNews', () => {
  const interests = ['technology'] as const;

  it('only includes selected interests without feedback', () => {
    const ranked = rankNews(
      articles,
      [...interests],
      {},
      NOW
    );

    const result = getPersonalNews(
      ranked,
      [...interests]
    );

    expect(result).toHaveLength(1);
    expect(result[0]?.category).toBe('technology');
  });

  it('includes new categories after positive feedback', () => {
    const feedback: Record<string, NewsFeedback> = {
      'science-1': {
        articleId: 'science-1',
        category: 'science',
        value: 1,
        createdAt: new Date(NOW).toISOString(),
      },
    };

    const ranked = rankNews(
      articles,
      [...interests],
      feedback,
      NOW
    );

    const result = getPersonalNews(
      ranked,
      [...interests]
    );

    expect(result).toHaveLength(2);

    expect(
      result.some(
        (article) => article.category === 'science'
      )
    ).toBe(true);
  });

  it('excludes unrelated categories with negative feedback', () => {
    const feedback: Record<string, NewsFeedback> = {
      'science-1': {
        articleId: 'science-1',
        category: 'science',
        value: -1,
        createdAt: new Date(NOW).toISOString(),
      },
    };

    const ranked = rankNews(
      articles,
      [...interests],
      feedback,
      NOW
    );

    const result = getPersonalNews(
      ranked,
      [...interests]
    );

    expect(result).toHaveLength(1);
    expect(result[0]?.category).toBe('technology');
  });

  it('preserves selected interests after negative feedback', () => {
    const ranked = rankNews(
      articles,
      [...interests],
      {
        'tech-1': createFeedback('tech-1', -1),
      },
      NOW
    );

    const result = getPersonalNews(
      ranked,
      [...interests]
    );

    expect(result).toHaveLength(1);
    expect(result[0]?.category).toBe('technology');
  });

  it('returns to profile interests after adaptation reset', () => {
    const ranked = rankNews(
      articles,
      [...interests],
      {},
      NOW
    );

    const result = getPersonalNews(
      ranked,
      [...interests]
    );

    expect(
      result.some(
        (article) => article.category === 'science'
      )
    ).toBe(false);
  });

  it('handles empty article lists', () => {
    expect(
      getPersonalNews([], [...interests])
    ).toEqual([]);
  });
});
});

