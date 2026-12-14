import { Sparkles, Layers, ThumbsUp, ThumbsDown } from 'lucide-react';

export type NewsTab = 'personal' | 'all' | 'liked' | 'disliked';

const tabs = [
  { value: 'personal', label: 'Для вас', Icon: Sparkles },
  { value: 'all', label: 'Все новости', Icon: Layers },
  { value: 'liked', label: 'Понравились', Icon: ThumbsUp },
  { value: 'disliked', label: 'Неинтересные', Icon: ThumbsDown },
] as const;

interface Props {
  value: NewsTab;
  counts: Record<NewsTab, number>;
  onChange: (value: NewsTab) => void;
}

export function NewsNavigation({ value, counts, onChange }: Props) {
  return (
    <div className="news-navigation" role="group" aria-label="Тип новостной ленты">
      {tabs.map(({ value: tab, label, Icon }) => (
        <button key={tab} type="button" className={`news-navigation__item${value === tab ? ' is-active' : ''}`} aria-pressed={value === tab} onClick={() => onChange(tab)}>
          <Icon size={17} aria-hidden="true" />
          <span>{label}</span>
          <span className="news-navigation__count">{counts[tab]}</span>
        </button>
      ))}
    </div>
  );
}
