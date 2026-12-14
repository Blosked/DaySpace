
import { useState } from 'react';
import { Tooltip } from 'antd';
import dayjs from 'dayjs';

import {
  getActivityLevel,
  type DailyActivityStats,
} from '../../utils/analytics';

interface ActivityHeatmapProps {
  history: DailyActivityStats[];
}

const LEGEND = [
  'Нет привычек',
  '0%',
  'До 25%',
  '26–75%',
  '76–99%',
  '100%',
];

export function ActivityHeatmap({
  history,
}: ActivityHeatmapProps) {
  const [selectedDate, setSelectedDate] =
    useState<string | null>(null);

  const selectedDay = history.find(
    (day) => day.date === selectedDate
  );

  const weekdays = Array.from(
    { length: 7 },
    (_, index) =>
      history[index]
        ? dayjs(history[index].date).format('dd')
        : ''
  );

  return (
    <section className="activity-heatmap">
      <div className="analytics-section-header">
        <h3>История активности</h3>

        <span>Последние {history.length} дней</span>
      </div>

      <div className="activity-heatmap__scroll">
        <div className="activity-heatmap__body">
          <div className="activity-heatmap__weekdays">
            {weekdays.map((day, index) => (
              <span key={index}>{day}</span>
            ))}
          </div>

          <div className="activity-heatmap__grid">
            {history.map((day) => {
              const level = getActivityLevel(day);

              const description = day.hasHabits
                ? `Выполнено: ${day.completed} из ${day.total}`
                : 'Нет запланированных привычек';

              return (
                <Tooltip
                  key={day.date}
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
                  <button
                    type="button"
                    className={
                      `activity-heatmap__cell ` +
                      `activity-heatmap__cell--${level}`
                    }
                    aria-label={
                      `${day.date}: ${description}`
                    }
                    aria-pressed={
                      selectedDate === day.date
                    }
                    onClick={() =>
                      setSelectedDate((previous) =>
                        previous === day.date
                          ? null
                          : day.date
                      )
                    }
                  />
                </Tooltip>
              );
            })}
          </div>
        </div>
      </div>

      <div className="activity-heatmap__legend">
        <span>Меньше</span>

        {LEGEND.map((label, index) => (
          <Tooltip key={label} title={label}>
            <span
              className={
                `activity-heatmap__legend-cell ` +
                `activity-heatmap__cell--${index}`
              }
            />
          </Tooltip>
        ))}

        <span>Больше</span>
      </div>

      {selectedDay && (
        <div
        className="activity-heatmap__details"
        aria-live="polite"
        >
        {selectedDay ? (
            <>
            <strong>
                {dayjs(selectedDay.date).format(
                'D MMMM YYYY'
                )}
            </strong>

            <span>
                {selectedDay.hasHabits
                ? `Выполнено ${selectedDay.completed} из ${selectedDay.total} · ${selectedDay.percentage}%`
                : 'Нет запланированных привычек'}
            </span>
            </>
        ) : (
            <span className="activity-heatmap__hint">
            Выбери день, чтобы посмотреть подробности
            </span>
        )}
        </div>
      )}
    </section>
  );
}

