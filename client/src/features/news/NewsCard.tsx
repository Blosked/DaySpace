
import { App, Button, Tag } from 'antd';

import {
  ExternalLink,
  ThumbsUp,
  ThumbsDown,
} from 'lucide-react';

import dayjs from 'dayjs';

import type {
  RankedNewsArticle,
} from '../../types';

import {
  NEWS_CATEGORIES,
} from '../../data/categories';

import {
  useAppStore,
} from '../../store/useAppStore';

import {
  RecommendationReason,
} from './RecommendationReason';

interface NewsCardProps {
  article: RankedNewsArticle;
}

export function NewsCard({
  article,
}: NewsCardProps) {
  const { message: messageApi } = App.useApp();

  const category = NEWS_CATEGORIES.find(
    (item) => item.value === article.category
  );

  const feedback = useAppStore(
    (state) =>
      state.newsFeedback[article.id]?.value
  );

  const setNewsFeedback = useAppStore(
    (state) => state.setNewsFeedback
  );

  const handleFeedback = (value: 1 | -1) => {
    const isRemoving = feedback === value;

    setNewsFeedback(
      article.id,
      article.category,
      value
    );

    if (isRemoving) {
      messageApi.info('Оценка отменена');
      return;
    }

    if (value === 1) {
      messageApi.success(
        'Положительная оценка учтена в рекомендациях'
      );
    } else {
      messageApi.info(
        'Отрицательная оценка учтена в рекомендациях'
      );
    }
  };

  return (
    <article className="news-card">
      <div className="news-card__meta">
        <Tag color="purple">
          {category?.emoji}{' '}
          {category?.label ?? article.category}
        </Tag>

        <span className="news-card__source">
          {article.source}
        </span>
      </div>

      <h3 className="news-card__title">
        <a
          href={article.url}
          target="_blank"
          rel="noopener noreferrer"
        >
          {article.title}
        </a>
      </h3>

      {article.description && (
        <p className="news-card__description">
          {article.description}
        </p>
      )}

      <RecommendationReason article={article} />

      <div className="news-card__footer">
        <time
          className="news-card__date"
          dateTime={article.publishedAt}
        >
          {dayjs(article.publishedAt).format(
            'D MMMM, HH:mm'
          )}
        </time>

        <a
          className="news-card__link"
          href={article.url}
          target="_blank"
          rel="noopener noreferrer"
        >
          Читать
          <ExternalLink size={14} />
        </a>
      </div>

      <div className="news-card__feedback">
        <Button
          size="small"
          type={
            feedback === 1
              ? 'primary'
              : 'default'
          }
          className={
            feedback === 1
              ? 'feedback-positive'
              : ''
          }
          icon={<ThumbsUp size={14} />}
          aria-pressed={feedback === 1}
          onClick={() => handleFeedback(1)}
        >
          Интересно
        </Button>

        <Button
          size="small"
          danger={feedback === -1}
          type={
            feedback === -1
              ? 'primary'
              : 'default'
          }
          icon={<ThumbsDown size={14} />}
          aria-pressed={feedback === -1}
          onClick={() => handleFeedback(-1)}
        >
          Не интересно
        </Button>
      </div>
    </article>
  );
}
