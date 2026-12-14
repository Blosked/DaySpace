
import { useState } from 'react';

import {
  Alert,
  Button,
  Checkbox,
  Empty,
  Popconfirm,
  Progress,
} from 'antd';

import {
  Archive,
  ListChecks,
  Plus,
} from 'lucide-react';

import dayjs from 'dayjs';

import { Widget } from '../../components/Widget/Widget';
import { useAppStore } from '../../store/useAppStore';

import {
  getHabitsForDate,
  getHabitProgress,
  isHabitCompleted,
  isFutureDate,
  getToday,
} from '../../utils/habits';

import { AddHabitModal } from './AddHabitModal';

import './HabitsWidget.scss';

export function HabitsWidget() {
  const [modalOpen, setModalOpen] = useState(false);

  const selectedDate = useAppStore(
    (state) => state.selectedDate
  );

  const habits = useAppStore(
    (state) => state.habits
  );

  const completions = useAppStore(
    (state) => state.habitCompletions
  );

  const toggleHabit = useAppStore(
    (state) => state.toggleHabit
  );

  const archiveHabit = useAppStore(
    (state) => state.archiveHabit
  );

  const visibleHabits = getHabitsForDate(
    habits,
    selectedDate
  );

  const progress = getHabitProgress(
    habits,
    completions,
    selectedDate
  );

  const future = isFutureDate(selectedDate);

  const isToday = selectedDate === getToday();

  return (
    <>
      <Widget
        title="Мои привычки"
        icon={<ListChecks />}
        className="dashboard__habits"
        action={
          <Button
            type="primary"
            size="small"
            icon={<Plus size={16} />}
            aria-label="Добавить привычку"
            onClick={() => setModalOpen(true)}
          />
        }
      >
        <div className="habits-widget">
          <div className="habits-widget__date">
            {isToday
              ? 'Сегодня'
              : dayjs(selectedDate).format(
                  'D MMMM YYYY'
                )}
          </div>

          <div className="habits-widget__progress">
            <div className="habits-widget__stats">
              <strong>{progress.percent}%</strong>

              <span>
                {progress.completed} из {progress.total}
              </span>
            </div>

            <Progress
              percent={progress.percent}
              showInfo={false}
              strokeColor="#36a879"
              trailColor="#e9e9f0"
            />

            <span className="habits-widget__caption">
              Прогресс выполнения привычек
            </span>
          </div>

          {future && (
            <Alert
              type="info"
              showIcon
              message="Будущая дата"
              description="Отмечать выполнение можно только сегодня или за прошедшие дни."
            />
          )}

          {visibleHabits.length === 0 ? (
            <Empty
              image={Empty.PRESENTED_IMAGE_SIMPLE}
              description={
                isToday
                  ? 'У вас пока нет привычек'
                  : 'На эту дату нет привычек'
              }
            />
          ) : (
            <div className="habits-widget__list">
              {visibleHabits.map((habit) => {
                const completed = isHabitCompleted(
                  completions,
                  habit.id,
                  selectedDate
                );

                return (
                  <div
                    key={habit.id}
                    className={[
                      'habits-widget__item',
                      completed
                        ? 'habits-widget__item--completed'
                        : '',
                    ].join(' ')}
                  >
                    <Checkbox
                      checked={completed}
                      disabled={future}
                      onChange={() =>
                        toggleHabit(
                          habit.id,
                          selectedDate
                        )
                      }
                    >
                      <span className="habits-widget__title">
                        {habit.title}
                      </span>
                    </Checkbox>

                    {isToday && (
                      <Popconfirm
                        title="Архивировать привычку?"
                        description="История выполнения сохранится."
                        okText="Архивировать"
                        cancelText="Отмена"
                        onConfirm={() =>
                          archiveHabit(habit.id)
                        }
                      >
                        <Button
                          type="text"
                          size="small"
                          aria-label={`Архивировать ${habit.title}`}
                          icon={<Archive size={16} />}
                        />
                      </Popconfirm>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          <Button
            type="dashed"
            block
            icon={<Plus size={16} />}
            onClick={() => setModalOpen(true)}
          >
            Добавить привычку
          </Button>

          {!isToday && (
            <p className="habits-widget__caption">
              Новые привычки создаются с текущего дня.
            </p>
          )}
        </div>
      </Widget>

      <AddHabitModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
      />
    </>
  );
}
