
import {
  describe,
  expect,
  it,
  beforeEach,
  afterEach,
  vi,
} from 'vitest';

import {
  isFutureDate,
  isHabitActiveOnDate,
  getHabitsForDate,
  isHabitCompleted,
  getHabitProgress,
} from './habits';

import type {
  Habit,
  HabitCompletion,
} from '../types';

const habits: Habit[] = [
  {
    id: '1',
    title: 'Читать книгу',
    createdAt: '2026-12-10',
  },
  {
    id: '2',
    title: 'Изучать JavaScript',
    createdAt: '2026-12-10',
  },
  {
    id: '3',
    title: 'Прогулка',
    createdAt: '2026-12-10',
    archivedAt: '2026-12-13',
  },
];

const completions: HabitCompletion[] = [
  {
    habitId: '1',
    date: '2026-12-14',
    completed: true,
  },
];

beforeEach(() => {
  vi.useFakeTimers();

  vi.setSystemTime(
    new Date(2026, 11, 14, 12, 0, 0)
  );
});

afterEach(() => {
  vi.useRealTimers();
});

describe('isFutureDate', () => {
  it('detects future dates', () => {
    expect(
      isFutureDate('2026-12-15')
    ).toBe(true);
  });

  it('does not treat today as future', () => {
    expect(
      isFutureDate('2026-12-14')
    ).toBe(false);
  });

  it('accepts past dates', () => {
    expect(
      isFutureDate('2026-12-13')
    ).toBe(false);
  });
});

describe('isHabitActiveOnDate', () => {
  it('shows habits after creation', () => {
    expect(
      isHabitActiveOnDate(
        habits[0]!,
        '2026-12-14'
      )
    ).toBe(true);
  });

  it('hides habits before creation', () => {
    expect(
      isHabitActiveOnDate(
        habits[0]!,
        '2026-12-09'
      )
    ).toBe(false);
  });

  it('preserves archived habit history', () => {
    expect(
      isHabitActiveOnDate(
        habits[2]!,
        '2026-12-12'
      )
    ).toBe(true);
  });

  it('hides archived habits on later dates', () => {
    expect(
      isHabitActiveOnDate(
        habits[2]!,
        '2026-12-14'
      )
    ).toBe(false);
  });
});

describe('getHabitsForDate', () => {
  it('returns only active habits', () => {
    expect(
      getHabitsForDate(
        habits,
        '2026-12-14'
      )
    ).toHaveLength(2);
  });
});

describe('isHabitCompleted', () => {
  it('detects completed habits', () => {
    expect(
      isHabitCompleted(
        completions,
        '1',
        '2026-12-14'
      )
    ).toBe(true);
  });

  it('keeps completions separate by date', () => {
    expect(
      isHabitCompleted(
        completions,
        '1',
        '2026-12-13'
      )
    ).toBe(false);
  });
});

describe('getHabitProgress', () => {
  it('calculates completion progress', () => {
    expect(
      getHabitProgress(
        habits,
        completions,
        '2026-12-14'
      )
    ).toMatchObject({
      total: 2,
      completed: 1,
      percent: 50,
    });
  });

  it('handles empty habit lists', () => {
    expect(
      getHabitProgress(
        [],
        [],
        '2026-12-14'
      )
    ).toMatchObject({
      total: 0,
      completed: 0,
      percent: 0,
    });
  });
});
