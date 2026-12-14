
import dayjs from 'dayjs';

import type {
  Habit,
  HabitCompletion,
} from '../types';

export type AnalyticsPeriod = 7 | 30;

export interface DailyActivityStats {
  date: string;
  total: number;
  completed: number;
  percentage: number;
  hasHabits: boolean;
  isPerfect: boolean;
}

export interface PeriodStats {
  total: number;
  completed: number;
  percentage: number;
  activeDays: number;
  perfectDays: number;
}

export interface StreakStats {
  current: number;
  best: number;
}

/**
 * Проверяет, была ли привычка активна
 * в указанную дату.
 */
export function isHabitScheduled(
  habit: Habit,
  date: string
): boolean {
  const createdAt = dayjs(habit.createdAt)
    .format('YYYY-MM-DD');

  const archivedAt = habit.archivedAt
    ? dayjs(habit.archivedAt).format('YYYY-MM-DD')
    : null;

  return (
    date >= createdAt &&
    (!archivedAt || date < archivedAt)
  );
}

/**
 * Рассчитывает статистику за конкретный день.
 */
export function getDailyStats(
  habits: Habit[],
  completions: HabitCompletion[],
  date: string
): DailyActivityStats {
  const completedIds = new Set(
    completions
      .filter(
        (item) =>
          item.date === date && item.completed
      )
      .map((item) => item.habitId)
  );

  const activeHabits = habits.filter(
    (habit) =>
      isHabitScheduled(habit, date) ||
      (
        habit.archivedAt &&
        dayjs(habit.archivedAt).format('YYYY-MM-DD') === date &&
        dayjs(habit.createdAt).format('YYYY-MM-DD') <= date &&
        completedIds.has(habit.id)
      )
  );

  const total = activeHabits.length;

  const completed = activeHabits.filter(
    (habit) => completedIds.has(habit.id)
  ).length;

  return {
    date,
    total,
    completed,
    percentage:
      total > 0
        ? Math.round((completed / total) * 100)
        : 0,
    hasHabits: total > 0,
    isPerfect: total > 0 && completed === total,
  };
}

/**
 * Формирует статистику за последние N дней,
 * включая сегодняшний день.
 */
export function getActivityHistory(
  habits: Habit[],
  completions: HabitCompletion[],
  days: number,
  today = dayjs().format('YYYY-MM-DD')
): DailyActivityStats[] {
  return Array.from(
    { length: Math.max(0, Math.floor(days)) },
    (_, index) => {
      const date = dayjs(today)
        .subtract(days - index - 1, 'day')
        .format('YYYY-MM-DD');

      return getDailyStats(
        habits,
        completions,
        date
      );
    }
  );
}

/**
 * Рассчитывает суммарную статистику за период.
 */
export function getPeriodStats(
  history: DailyActivityStats[]
): PeriodStats {
  const total = history.reduce(
    (sum, day) => sum + day.total,
    0
  );

  const completed = history.reduce(
    (sum, day) => sum + day.completed,
    0
  );

  return {
    total,
    completed,
    percentage:
      total > 0
        ? Math.round((completed / total) * 100)
        : 0,
    activeDays: history.filter(
      (day) => day.hasHabits
    ).length,
    perfectDays: history.filter(
      (day) => day.isPerfect
    ).length,
  };
}

/**
 * Рассчитывает текущую и лучшую серии.
 *
 * День без привычек не увеличивает
 * и не прерывает серию.
 *
 * Незавершённый сегодняшний день
 * не прерывает текущую серию.
 */
export function getStreakStats(
  habits: Habit[],
  completions: HabitCompletion[],
  today = dayjs().format('YYYY-MM-DD')
): StreakStats {
  if (habits.length === 0) {
    return {
      current: 0,
      best: 0,
    };
  }

  const firstDate = habits
    .map((habit) =>
      dayjs(habit.createdAt).format('YYYY-MM-DD')
    )
    .sort()[0];

  const days =
    dayjs(today).diff(dayjs(firstDate), 'day') + 1;

  if (days <= 0) {
    return {
      current: 0,
      best: 0,
    };
  }

  const history = getActivityHistory(
    habits,
    completions,
    days,
    today
  );

  let current = 0;
  let best = 0;

  for (const day of history) {
    if (!day.hasHabits) {
      continue;
    }

    if (day.isPerfect) {
      current += 1;
      best = Math.max(best, current);
      continue;
    }

    if (day.date !== today) {
      current = 0;
    }
  }

  return {
    current,
    best,
  };
}

/**
 * Уровень интенсивности для тепловой карты.
 */
export function getActivityLevel(
  day: DailyActivityStats
): number {
  if (!day.hasHabits) return 0;
  if (day.completed === 0) return 1;
  if (day.isPerfect) return 5;
  if (day.percentage <= 25) return 2;
  if (day.percentage <= 75) return 3;

  return 4;
}
