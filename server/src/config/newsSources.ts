
import type { NewsSource } from '../types/news.js';

export const NEWS_SOURCES: NewsSource[] = [
  {
    id: 'habr',
    name: 'Хабр',
    url: 'https://habr.com/ru/rss/articles/?fl=ru',
    category: 'technology',
  },
  {
    id: '3dnews',
    name: '3DNews',
    url: 'https://3dnews.ru/news/rss/',
    category: 'technology',
  },
  {
    id: 'nplus1',
    name: 'N + 1',
    url: 'https://nplus1.ru/rss',
    category: 'science',
  },
  {
    id: 'kommersant-business',
    name: 'Коммерсантъ',
    url: 'https://www.kommersant.ru/RSS/section-business.xml',
    category: 'business',
  },
  {
    id: 'championat',
    name: 'Чемпионат',
    url: 'https://www.championat.com/rss/news/',
    category: 'sports',
  },
  {
    id: 'stopgame',
    name: 'StopGame',
    url: 'https://stopgame.ru/rss/news.xml',
    category: 'gaming',
  },
  {
    id: 'kommersant-culture',
    name: 'Коммерсантъ',
    url: 'https://www.kommersant.ru/RSS/section-culture.xml',
    category: 'culture',
  },
  {
    id: 'lenta-world',
    name: 'Лента.ру',
    url: 'https://lenta.ru/rss/news/world',
    category: 'world',
  },
];
