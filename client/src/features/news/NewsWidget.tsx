
import { useState } from 'react';

import {
  Alert,
  Button,
  Empty,
  Skeleton,
} from 'antd';

import {
  Newspaper,
  RefreshCw,
} from 'lucide-react';

import dayjs from 'dayjs';

import { Widget } from '../../components/Widget/Widget';
import { useAppStore } from '../../store/useAppStore';
import { useNews } from '../../hooks/useNews';
import { NEWS_CATEGORIES } from '../../data/categories';

import type { NewsCategory } from '../../types';

import { NewsCard } from './NewsCard';

import './NewsWidget.scss';

type NewsFilter =
  | 'personal'
  | 'all'
  | NewsCategory;

const PAGE_SIZE = 6;

export function NewsWidget() {
  const profile = useAppStore(
    (state) => state.profile
  );

  const {
    data,
    loading,
    error,
    refresh,
  } = useNews();

  const [filter, setFilter] =
    useState<NewsFilter>('personal');

  const [visibleCount, setVisibleCount] =
    useState(PAGE_SIZE);

  const articles = data?.articles ?? [];

  const filteredArticles = articles.filter(
    (article) => {
      if (filter === 'all') {
        return true;
      }

      if (filter === 'personal') {
        return (
          profile?.interests.includes(
            article.category
          ) ?? true
        );
      }

      return article.category === filter;
    }
  );

  const visibleArticles = filteredArticles.slice(
    0,
    visibleCount
  );

  const filters: {
    value: NewsFilter;
    label: string;
  }[] = [
    {
      value: 'personal',
      label: 'Для вас',
    },
    {
      value: 'all',
      label: 'Все',
    },
    ...NEWS_CATEGORIES.map((category) => ({
      value: category.value,
      label: `${category.emoji} ${category.label}`,
    })),
  ];

  const handleFilterChange = (
    value: NewsFilter
  ) => {
    setFilter(value);
    setVisibleCount(PAGE_SIZE);
  };

  return (
    <Widget
      title="Новости для вас"
      icon={<Newspaper />}
      className="dashboard__news"
      action={
        <Button
          type="text"
          icon={<RefreshCw size={18} />}
          loading={loading}
          onClick={refresh}
          aria-label="Обновить новости"
        />
      }
    >
      <div className="news-widget">
        <p className="news-widget__description">
          Актуальные публикации из открытых RSS-источников.
        </p>

        <div className="news-widget__filters">
          {filters.map((item) => (
            <Button
              key={item.value}
              size="small"
              shape="round"
              type={
                filter === item.value
                  ? 'primary'
                  : 'default'
              }
              aria-pressed={filter === item.value}
              onClick={() =>
                handleFilterChange(item.value)
              }
            >
              {item.label}
            </Button>
          ))}
        </div>

        {data && (
          <div className="news-widget__status">
            Обновлено:{' '}
            {dayjs(data.updatedAt).format(
              'D MMMM, HH:mm'
            )}
            {' · '}
            Найдено: {filteredArticles.length}
          </div>
        )}

        {error && (
          <Alert
            type="error"
            showIcon
            message="Ошибка загрузки новостей"
            description={error}
            action={
              <Button
                size="small"
                onClick={refresh}
                disabled={loading}
              >
                Повторить
              </Button>
            }
          />
        )}

        {data?.stale ? (
          <Alert
            type="warning"
            showIcon
            message="Показаны ранее загруженные новости"
            description="Источники временно недоступны."
          />
        ) : Boolean(data?.failedSources.length) && (
          <Alert
            type="info"
            showIcon
            message="Некоторые источники временно недоступны"
            description="Новости из остальных источников доступны."
          />
        )}

        {loading && !data ? (
          <div className="news-widget__grid">
            {Array.from({ length: 6 }, (_, index) => (
              <div
                key={index}
                className="news-card"
              >
                <Skeleton
                  active
                  paragraph={{ rows: 3 }}
                />
              </div>
            ))}
          </div>
        ) : data ? (
          visibleArticles.length > 0 ? (
            <div className="news-widget__grid">
              {visibleArticles.map((article) => (
                <NewsCard
                  key={article.id}
                  article={article}
                />
              ))}
            </div>
          ) : (
            <Empty
              image={Empty.PRESENTED_IMAGE_SIMPLE}
              description="В этой категории пока нет новостей"
            >
              {filter !== 'all' && (
                <Button
                  onClick={() =>
                    handleFilterChange('all')
                  }
                >
                  Показать все новости
                </Button>
              )}
            </Empty>
          )
        ) : null}

        {visibleCount < filteredArticles.length && (
          <Button
            block
            onClick={() =>
              setVisibleCount(
                (previous) => previous + PAGE_SIZE
              )
            }
          >
            Показать ещё
          </Button>
        )}

        <p className="news-widget__caption">
          Материалы принадлежат соответствующим
          источникам. Полные публикации доступны
          по ссылкам на оригиналы.
        </p>
      </div>
    </Widget>
  );
}
