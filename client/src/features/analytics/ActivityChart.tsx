
import { Tooltip } from 'antd';
import dayjs from 'dayjs';
import { getPeriodStats } from '../../utils/analytics';

import type {
  DailyActivityStats,
} from '../../utils/analytics';

interface ActivityChartProps {
  history: DailyActivityStats[];
}

export function ActivityChart({
  history,
}: ActivityChartProps) {
  const isCompact = history.length > 7;
    const stats = getPeriodStats(history);
  return (
    <section className="activity-chart">
      <div className="analytics-section-header">
        <h3>Динамика выполнения</h3>

        <span>
          Последние {history.length} дней
        </span>
      </div>

      <div className="activity-chart__container">
        <div className="activity-chart__axis">
          {[100, 75, 50, 25, 0].map((value) => (
            <span key={value}>{value}%</span>
          ))}
        </div>

        <div className="activity-chart__plot">
          <div
            className="activity-chart__grid"
            aria-hidden="true"
          >
            {[100, 75, 50, 25, 0].map((value) => (
              <div key={value} />
            ))}
          </div>

          <div
            className={
              `activity-chart__bars ${
                isCompact
                  ? 'activity-chart__bars--compact'
                  : ''
              }`
            }
          >
            {history.map((day, index) => {
              const isToday =
                index === history.length - 1;

              const showLabel =
                !isCompact ||
                index % 5 === 0 ||
                isToday;

              const description = day.hasHabits
                ? `${day.completed} из ${day.total} · ${day.percentage}%`
                : 'Нет запланированных привычек';

              return (
                <div
                  key={day.date}
                  className="activity-chart__column"
                >
                  <Tooltip
                    title={
                      <>
                        <div>
                          {dayjs(day.date).format(
                            'D MMMM YYYY'
                          )}
                        </div>
                        <div>{description}</div>
                      </>
                    }
                  >
                    <div
                      className="activity-chart__track"
                      tabIndex={0}
                      aria-label={
                        `${day.date}: ${description}`
                      }
                    >
                      <div
                        className={
                          `activity-chart__bar ${
                            isToday
                              ? 'activity-chart__bar--today'
                              : ''
                          }`
                        }
                        style={{
                          height: day.hasHabits
                            ? `${day.percentage}%`
                            : '0%',
                        }}
                      />
                    </div>
                  </Tooltip>

                  <span className="activity-chart__label">
                    {showLabel
                      ? dayjs(day.date).format(
                          isCompact ? 'D' : 'dd'
                        )
                      : '\u00A0'}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
      <div className="activity-chart__details">
  <span>Выполнение за период</span>

  <strong>
    {stats.total > 0
      ? `${stats.percentage}%`
      : '—'}
  </strong>
</div>
    </section>
  );
}
