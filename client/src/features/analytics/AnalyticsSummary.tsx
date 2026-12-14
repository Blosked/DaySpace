
import {
  Target,
  ListChecks,
  Flame,
  Trophy,
} from 'lucide-react';

import type {
  PeriodStats,
  StreakStats,
} from '../../utils/analytics';

interface AnalyticsSummaryProps {
  stats: PeriodStats;
  streaks: StreakStats;
}

function formatDays(days: number): string {
  const lastTwo = days % 100;
  const last = days % 10;

  if (lastTwo >= 11 && lastTwo <= 14) {
    return `${days} дней`;
  }

  if (last === 1) {
    return `${days} день`;
  }

  if (last >= 2 && last <= 4) {
    return `${days} дня`;
  }

  return `${days} дней`;
}

export function AnalyticsSummary({
  stats,
  streaks,
}: AnalyticsSummaryProps) {
  const items = [
    {
      title: 'Выполнение',
      value: stats.total > 0
        ? `${stats.percentage}%`
        : '—',
      description: 'За выбранный период',
      icon: Target,
      variant: 'success',
    },
    {
      title: 'Выполнено',
      value: `${stats.completed} / ${stats.total}`,
      description: 'От запланированного',
      icon: ListChecks,
      variant: 'primary',
    },
    {
      title: 'Текущая серия',
      value: formatDays(streaks.current),
      description: 'Успешные дни подряд',
      icon: Flame,
      variant: 'warning',
    },
    {
      title: 'Лучшая серия',
      value: formatDays(streaks.best),
      description: 'Твой личный рекорд',
      icon: Trophy,
      variant: 'primary',
    },
  ];

  return (
    <div className="analytics-summary">
      {items.map((item) => {
        const Icon = item.icon;

        return (
          <div
            key={item.title}
            className="analytics-summary__card"
          >
            <div
              className={
                `analytics-summary__icon ` +
                `analytics-summary__icon--${item.variant}`
              }
            >
              <Icon size={20} />
            </div>

            <span className="analytics-summary__label">
              {item.title}
            </span>

            <strong className="analytics-summary__value">
              {item.value}
            </strong>

            <span className="analytics-summary__description">
              {item.description}
            </span>
          </div>
        );
      })}
    </div>
  );
}
