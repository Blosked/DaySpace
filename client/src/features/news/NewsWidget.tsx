import { useMemo, useState } from 'react';
import { Alert, Button, Empty, Skeleton, Tooltip } from 'antd';
import { Newspaper, RefreshCw, Clock } from 'lucide-react';
import dayjs from 'dayjs';
import { Widget } from '../../components/Widget/Widget';
import { useAppStore } from '../../store/useAppStore';
import { useNews } from '../../hooks/useNews';
import { NEWS_CATEGORIES } from '../../data/categories';
import { rankNews, getPersonalNews } from '../../utils/recommendations';
import { NewsCard } from './NewsCard';
import { AdaptationModal } from './AdaptationModal';
import { NewsNavigation, type NewsTab } from './NewsNavigation';
import { NewsCategoryFilter, type CategoryFilter } from './NewsCategoryFilter';
import { NewsPersonalization } from './NewsPersonalization';
import './NewsWidget.scss';

const PAGE_SIZE = 6;
const headings: Record<NewsTab, string> = {
  personal: 'Рекомендовано для тебя', all: 'Последние публикации',
  liked: 'Понравившиеся публикации', disliked: 'Неинтересные публикации',
};

export function NewsWidget() {
  const profile = useAppStore(state => state.profile);
  const feedback = useAppStore(state => state.newsFeedback);
  const { data, loading, error, refresh } = useNews();
  const [activeTab, setActiveTab] = useState<NewsTab>('personal');
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('all');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [adaptationOpen, setAdaptationOpen] = useState(false);

  const rankedArticles = useMemo(() => rankNews(data?.articles ?? [], profile?.interests ?? [], feedback), [data, profile, feedback]);
  const feeds = useMemo(() => {
    const all = [...rankedArticles].sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime());
    return {
      personal: getPersonalNews(rankedArticles, profile?.interests ?? [], feedback),
      all,
      liked: all.filter(article => feedback[article.id]?.value === 1),
      disliked: all.filter(article => feedback[article.id]?.value === -1),
    };
  }, [rankedArticles, profile, feedback]);

  const currentFeed = feeds[activeTab];
  const categories = NEWS_CATEGORIES.filter(item => activeTab === 'all' || currentFeed.some(article => article.category === item.value)).map(item => item.value);
  // Keep the selected topic even if its last article is rated, so the feed does not jump to another topic.
  const availableCategories = activeCategory !== 'all' && !categories.includes(activeCategory) ? [...categories, activeCategory] : categories;
  const effectiveCategory = activeCategory;
  const filteredArticles = effectiveCategory === 'all' ? currentFeed : currentFeed.filter(article => article.category === effectiveCategory);
  const visibleArticles = filteredArticles.slice(0, visibleCount);
  const counts = { personal: feeds.personal.length, all: feeds.all.length, liked: feeds.liked.length, disliked: feeds.disliked.length };

  function handleTabChange(tab: NewsTab) {
    setActiveTab(tab);
    setActiveCategory('all');
    setVisibleCount(PAGE_SIZE);
  }
  function handleCategoryChange(category: CategoryFilter) {
    setActiveCategory(category);
    setVisibleCount(PAGE_SIZE);
  }
  const emptyDescription = effectiveCategory !== 'all' ? 'В этой теме пока нет публикаций' : activeTab === 'personal' ? 'Пока нет новых рекомендаций' : activeTab === 'liked' ? 'Пока нет понравившихся публикаций' : activeTab === 'disliked' ? 'Пока нет отрицательно оценённых публикаций' : 'Пока нет новостей';

  return (
    <Widget title="Новостная лента" icon={<Newspaper />} className="dashboard__news" action={
      <Tooltip title="Обновить новости">
        <Button type="text" icon={<RefreshCw size={18} />} loading={loading} onClick={refresh} aria-label="Обновить новости" />
      </Tooltip>
    }>
      <div className="news-widget">
        <NewsPersonalization interests={profile?.interests ?? []} onSettings={() => setAdaptationOpen(true)} />
        <NewsNavigation value={activeTab} counts={counts} onChange={handleTabChange} />
        <NewsCategoryFilter value={effectiveCategory} categories={availableCategories} onChange={handleCategoryChange} />
        <div className="news-widget__section-heading">
          <h3>{headings[activeTab]} {data && <span className="news-widget__result-count">{filteredArticles.length}</span>}</h3>
          {data && <div className="news-widget__status"><Clock size={14} aria-hidden="true" /> Обновлено: {dayjs(data.updatedAt).format('D MMMM, HH:mm')}</div>}
        </div>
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
            {Array.from(
              { length: PAGE_SIZE },
              (_, index) => (
                <div
                  key={index}
                  className="news-card"
                >
                  <Skeleton
                    active
                    paragraph={{ rows: 3 }}
                  />
                </div>
              )
            )}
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
              description={emptyDescription}
            >
              {(activeTab !== 'all' || effectiveCategory !== 'all') && (
                <Button
                  onClick={() =>
                    handleTabChange('all')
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
            className="news-widget__more"
            onClick={() =>
              setVisibleCount(
                (previous) =>
                  previous + PAGE_SIZE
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

      <AdaptationModal
        open={adaptationOpen}
        onClose={() => setAdaptationOpen(false)}
      />
    </Widget>
  );
}
