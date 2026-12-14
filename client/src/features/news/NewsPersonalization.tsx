import { Button } from 'antd';
import { Sparkles, SlidersHorizontal } from 'lucide-react';
import { NEWS_CATEGORIES } from '../../data/categories';
import type { NewsCategory } from '../../types';

interface Props {
  interests: NewsCategory[];
  onSettings: () => void;
}

export function NewsPersonalization({ interests, onSettings }: Props) {
  const labels = NEWS_CATEGORIES.filter(item => interests.includes(item.value)).map(item => item.label);
  return (
    <section className="news-personalization" aria-label="Персонализация новостей">
      <div className="news-personalization__icon"><Sparkles size={23} aria-hidden="true" /></div>
      <div className="news-personalization__body">
        <h3>Твоя персональная подборка</h3>
        <p>Учитываем интересы, оценки, свежесть и разнообразие новостей.</p>
        {labels.length > 0 && <div className="news-personalization__interests"><span>Интересы профиля:</span>{labels.map(label => <span className="news-personalization__tag" key={label}>{label}</span>)}</div>}
      </div>
      <Button className="news-personalization__settings" icon={<SlidersHorizontal size={16} />} onClick={onSettings}>Настроить</Button>
    </section>
  );
}
