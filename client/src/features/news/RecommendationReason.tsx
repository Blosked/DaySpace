
import { Popover } from 'antd';
import { Info } from 'lucide-react';

import type {
  RankedNewsArticle,
} from '../../types';

interface RecommendationReasonProps {
  article: RankedNewsArticle;
}

function formatScore(value: number): string {
  return value > 0
    ? `+${value}`
    : String(value);
}

export function RecommendationReason({
  article,
}: RecommendationReasonProps) {
  const factors = [
    {
      label: 'Соответствие интересам',
      value: article.interestScore,
    },
    {
      label: 'Ваши предыдущие оценки',
      value: article.adaptationScore,
    },
    {
      label: 'Свежесть публикации',
      value: article.freshnessScore,
    },
  ];

  const content = (
    <div className="recommendation-reason">
      <p className="recommendation-reason__description">
        Рейтинг рассчитывается на основе
        ваших интересов, оценок новостей
        и даты публикации.
      </p>

      {factors.map((factor) => (
        <div
          key={factor.label}
          className="recommendation-reason__factor"
        >
          <span>{factor.label}</span>

          <strong
            className={
              factor.value > 0
                ? 'score-positive'
                : factor.value < 0
                  ? 'score-negative'
                  : 'score-neutral'
            }
          >
            {formatScore(factor.value)}
          </strong>
        </div>
      ))}

      <div className="recommendation-reason__total">
        <span>Итоговый рейтинг</span>
        <strong>{article.score}</strong>
      </div>
    </div>
  );

  return (
    <Popover
      title="Почему эта новость?"
      content={content}
      trigger="click"
      placement="top"
    >
      <button
        type="button"
        className="news-card__reason"
      >
        <Info size={14} />
        Почему рекомендовано?
      </button>
    </Popover>
  );
}
