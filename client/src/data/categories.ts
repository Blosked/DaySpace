
import type { NewsCategory } from '../types';

export const NEWS_CATEGORIES: {
  value: NewsCategory;
  label: string;
  emoji: string;
}[] = [
  {
    value: 'technology',
    label: 'Технологии',
    emoji: '💻',
  },
  {
    value: 'science',
    label: 'Наука',
    emoji: '🔬',
  },
  {
    value: 'business',
    label: 'Бизнес',
    emoji: '📈',
  },
  {
    value: 'sports',
    label: 'Спорт',
    emoji: '⚽',
  },
  {
    value: 'gaming',
    label: 'Игры',
    emoji: '🎮',
  },
  {
    value: 'culture',
    label: 'Культура',
    emoji: '🎨',
  },
  {
    value: 'world',
    label: 'Мир',
    emoji: '🌍',
  },
];
