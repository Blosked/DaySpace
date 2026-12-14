
import { Button, Calendar } from 'antd';
import { CalendarDays } from 'lucide-react';
import dayjs from 'dayjs';

import { Widget } from '../../components/Widget/Widget';
import { useAppStore } from '../../store/useAppStore';
import { getHabitProgress } from '../../utils/habits';

import './CalendarWidget.scss';

export function CalendarWidget() {
  const selectedDate = useAppStore(
    (state) => state.selectedDate
  );

  const setSelectedDate = useAppStore(
    (state) => state.setSelectedDate
  );

  const habits = useAppStore(
    (state) => state.habits
  );

  const completions = useAppStore(
    (state) => state.habitCompletions
  );

  const today = dayjs().format('YYYY-MM-DD');

  return (
    <Widget
      title="Календарь"
      icon={<CalendarDays />}
      className="dashboard__calendar"
      action={
        <Button
          size="small"
          onClick={() => setSelectedDate(today)}
        >
          Сегодня
        </Button>
      }
    >
      <div className="calendar-widget">
        <Calendar
          fullscreen={false}
          mode="month"
          value={dayjs(selectedDate)}
          onSelect={(date, info) => {
            if (info.source === 'date') {
              setSelectedDate(
                date.format('YYYY-MM-DD')
              );
            }
          }}
          onPanelChange={(date) => {
            setSelectedDate(
              date.format('YYYY-MM-DD')
            );
          }}
        cellRender={(date, info) => {
        if (info.type !== 'date') {
            return null;
        }

        const formattedDate = date.format('YYYY-MM-DD');

        const progress = getHabitProgress(
            habits,
            completions,
            formattedDate
        );

        if (progress.completed === 0) {
            return null;
        }

        const isComplete =
            progress.total > 0 &&
            progress.percent === 100;

        return (
            <span
            className={[
                'calendar-widget__indicator',
                isComplete
                ? 'calendar-widget__indicator--complete'
                : 'calendar-widget__indicator--active',
            ].join(' ')}
            title={`Выполнено ${progress.completed} из ${progress.total}`}
            />
        );
        }}
        />

        <div className="calendar-widget__selected">
          <span>Выбранная дата</span>

          <strong>
            {dayjs(selectedDate).format(
              'D MMMM YYYY'
            )}
          </strong>
        </div>

        <div className="calendar-widget__legend">
          <span>
            <i className="calendar-widget__dot calendar-widget__dot--partial" />
            Частично
          </span>

          <span>
            <i className="calendar-widget__dot calendar-widget__dot--complete" />
            Выполнено всё
          </span>
        </div>
      </div>
    </Widget>
  );
}
