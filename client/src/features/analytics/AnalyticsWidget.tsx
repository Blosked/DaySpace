
import {
  useMemo,
  useState,
  useEffect,
} from 'react';

import { Segmented, Empty } from 'antd';
import { ChartNoAxesCombined } from 'lucide-react';
import dayjs from 'dayjs';

import { Widget } from '../../components/Widget/Widget';
import { useAppStore } from '../../store/useAppStore';

import {
  getActivityHistory,
  getPeriodStats,
  getStreakStats,
  type AnalyticsPeriod,
} from '../../utils/analytics';

import { AnalyticsSummary } from './AnalyticsSummary';
import { ActivityChart } from './ActivityChart';
import { ActivityHeatmap } from './ActivityHeatmap';

import './AnalyticsWidget.scss';

export function AnalyticsWidget() {
  const habits = useAppStore(
    (state) => state.habits
  );

  const completions = useAppStore(
    (state) => state.habitCompletions
  );

  const [period, setPeriod] =
    useState<AnalyticsPeriod>(7);

  const [today, setToday] = useState(
    () => dayjs().format('YYYY-MM-DD')
  );

  useEffect(() => {
    const updateDate = () => {
      setToday(dayjs().format('YYYY-MM-DD'));
    };

    const interval = window.setInterval(
      updateDate,
      60_000
    );

    window.addEventListener('focus', updateDate);

    return () => {
      window.clearInterval(interval);
      window.removeEventListener(
        'focus',
        updateDate
      );
    };
  }, []);

  const history = useMemo(
    () =>
      getActivityHistory(
        habits,
        completions,
        84,
        today
      ),
    [habits, completions, today]
  );

  const periodHistory = useMemo(
    () => history.slice(-period),
    [history, period]
  );

  const stats = useMemo(
    () => getPeriodStats(periodHistory),
    [periodHistory]
  );

  const streaks = useMemo(
    () => getStreakStats(
      habits,
      completions,
      today
    ),
    [habits, completions, today]
  );

  return (
    <Widget
      title="Моя активность"
      icon={<ChartNoAxesCombined />}
      className="dashboard__analytics"
      action={
        <Segmented
          size="small"
          value={period}
          options={[
            { label: 'Неделя', value: 7 },
            { label: 'Месяц', value: 30 },
          ]}
          onChange={(value) =>
            setPeriod(value as AnalyticsPeriod)
          }
        />
      }
    >
      <div className="analytics-widget">
        <p className="analytics-widget__description">
          Отслеживай прогресс, формируй привычки
          и наблюдай за своими результатами.
        </p>

        {habits.length === 0 ? (
          <Empty
            image={Empty.PRESENTED_IMAGE_SIMPLE}
            description={
              'Добавь первую привычку, чтобы начать отслеживать активность'
            }
          />
        ) : (
        <>
        <AnalyticsSummary
            stats={stats}
            streaks={streaks}
        />

        <div className="analytics-widget__visualizations">
            <ActivityChart
            history={periodHistory}
            />

            <ActivityHeatmap
            history={history}
            />
        </div>

        <p className="analytics-widget__caption">
            Серия увеличивается за каждый день,
            в который выполнены все
            запланированные привычки.
        </p>
        </>
        )}
      </div>
    </Widget>
  );
}
