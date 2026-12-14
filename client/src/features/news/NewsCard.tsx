
import { Tag } from 'antd';
import { ExternalLink } from 'lucide-react';
import dayjs from 'dayjs';

import type { NewsArticle } from '../../types';
import { NEWS_CATEGORIES } from '../../data/categories';

interface NewsCardProps {
  article: NewsArticle;
}

export function NewsCard({
  article,
}: NewsCardProps) {
  const category = NEWS_CATEGORIES.find(
    (item) => item.value === article.category
  );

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
    </article>
  );
}
