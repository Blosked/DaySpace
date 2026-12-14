import { LayoutGrid, Monitor, FlaskConical, ChartNoAxesCombined, Trophy, Gamepad2, Palette, Globe } from 'lucide-react';
import { NEWS_CATEGORIES } from '../../data/categories';
import type { NewsCategory } from '../../types';

export type CategoryFilter = 'all' | NewsCategory;
const icons = { technology: Monitor, science: FlaskConical, business: ChartNoAxesCombined, sports: Trophy, gaming: Gamepad2, culture: Palette, world: Globe };

interface Props {
  value: CategoryFilter;
  categories: NewsCategory[];
  onChange: (value: CategoryFilter) => void;
}

export function NewsCategoryFilter({ value, categories, onChange }: Props) {
  const options = [
    { value: 'all' as const, label: 'Все темы', Icon: LayoutGrid },
    ...NEWS_CATEGORIES.filter(item => categories.includes(item.value)).map(item => ({ value: item.value, label: item.label, Icon: icons[item.value] })),
  ];
  return (
    <div className="news-topics" role="group" aria-label="Темы публикаций">
      {options.map(({ value: topic, label, Icon }) => (
        <button key={topic} type="button" className={`news-topics__item${value === topic ? ' is-active' : ''}`} aria-pressed={value === topic} onClick={() => onChange(topic)}>
          <Icon size={16} aria-hidden="true" />{label}
        </button>
      ))}
    </div>
  );
}
