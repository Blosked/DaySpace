
export const RECOMMENDATION_CONFIG = {
  interestBonus: 5,

  positiveFeedbackWeight: 2,
  negativeFeedbackWeight: -2,

  minAdaptationWeight: -10,
  maxAdaptationWeight: 10,

  freshness: {
    last24Hours: 3,
    last72Hours: 2,
    last7Days: 1,
    older: 0,
  },

  diversity: {
    consecutiveCategoryPenalty: 5,
    categoryFrequencyPenalty: 2,
    maxConsecutiveCategory: 2,
  },
} as const;
