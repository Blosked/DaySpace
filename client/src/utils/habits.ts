
import dayjs from 'dayjs';

import type {
  Habit,
  HabitCompletion,
} from '../types';

export function getToday(): string {
  return dayjs().format('YYYY-MM-DD');
}

export function isFutureDate(date: string): boolean {
  return date > getToday();
}

export function isHabitActiveOnDate(
  habit: Habit,
  date: string
): boolean {
  if (date < habit.createdAt) {
    return false;
  }

  if (
    habit.archivedAt &&
    date >= habit.archivedAt
  ) {
    return false;
  }

  return true;
}

export function getHabitsForDate(
  habits: Habit[],
  date: string
): Habit[] {
  return habits.filter((habit) =>
    isHabitActiveOnDate(habit, date)
  );
}

export function isHabitCompleted(
  completions: HabitCompletion[],
  habitId: string,
  date: string
): boolean {
  return completions.some(
    (item) =>
      item.habitId === habitId &&
      item.date === date &&
      item.completed
  );
}

export function getHabitProgress(
  habits: Habit[],
  completions: HabitCompletion[],
  date: string
) {
  const activeHabits = getHabitsForDate(
    habits,
    date
  );

  const completed = activeHabits.filter(
    (habit) =>
      isHabitCompleted(
        completions,
        habit.id,
        date
      )
  ).length;

  const total = activeHabits.length;

  return {
    completed,
    total,
    percent:
      total === 0
        ? 0
        : Math.round((completed / total) * 100),
  };
}
