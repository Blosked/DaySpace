
import { describe, expect, it } from 'vitest';

import type {
  Habit,
  HabitCompletion,
} from '../types';

import {
  isHabitScheduled,
  getDailyStats,
  getActivityHistory,
  getPeriodStats,
  getStreakStats,
  getActivityLevel,
} from './analytics';

const habits: Habit[] = [
  {
    id: '1',
    title: 'Чтение',
    createdAt: '2026-12-01',
  },
  {
    id: '2',
    title: 'Тренировка',
    createdAt: '2026-12-01',
  },
];

function completion(
  habitId: string,
  date: string
): HabitCompletion {
  return {
    habitId,
    date,
    completed: true,
  };
}

describe('isHabitScheduled', () => {
  it('не учитывает привычку до создания', () => {
    expect(
      isHabitScheduled(habits[0], '2026-11-30')
    ).toBe(false);
  });

  it('учитывает привычку в день создания', () => {
    expect(
      isHabitScheduled(habits[0], '2026-12-01')
    ).toBe(true);
  });

  it('не планирует привычку после архивации', () => {
    const archived = {
      ...habits[0],
      archivedAt: '2026-12-05',
    };

    expect(
      isHabitScheduled(archived, '2026-12-06')
    ).toBe(false);
  });
});

describe('getDailyStats', () => {
  it('возвращает 50% при выполнении одной из двух привычек', () => {
    const result = getDailyStats(
      habits,
      [completion('1', '2026-12-01')],
      '2026-12-01'
    );

    expect(result.percentage).toBe(50);
    expect(result.completed).toBe(1);
    expect(result.total).toBe(2);
  });

  it('определяет полностью выполненный день', () => {
    const result = getDailyStats(
      habits,
      [
        completion('1', '2026-12-01'),
        completion('2', '2026-12-01'),
      ],
      '2026-12-01'
    );

    expect(result.percentage).toBe(100);
    expect(result.isPerfect).toBe(true);
  });

  it('корректно обрабатывает отсутствие привычек', () => {
    const result = getDailyStats(
      [],
      [],
      '2026-12-01'
    );

    expect(result.total).toBe(0);
    expect(result.hasHabits).toBe(false);
    expect(result.isPerfect).toBe(false);
  });

  it('не учитывает дубли отметок', () => {
    const result = getDailyStats(
      habits,
      [
        completion('1', '2026-12-01'),
        completion('1', '2026-12-01'),
      ],
      '2026-12-01'
    );

    expect(result.completed).toBe(1);
  });

  it('сохраняет выполненную отметку в день архивации', () => {
    const result = getDailyStats(
      [
        {
          ...habits[0],
          archivedAt: '2026-12-05',
        },
      ],
      [completion('1', '2026-12-05')],
      '2026-12-05'
    );

    expect(result.completed).toBe(1);
    expect(result.total).toBe(1);
  });

  it('не учитывает неизвестную привычку', () => {
    const result = getDailyStats(
      habits,
      [completion('unknown', '2026-12-01')],
      '2026-12-01'
    );

    expect(result.completed).toBe(0);
  });
});

describe('getActivityHistory', () => {
  it('формирует историю за семь дней', () => {
    const result = getActivityHistory(
      habits,
      [],
      7,
      '2026-12-07'
    );

    expect(result).toHaveLength(7);
    expect(result[0].date).toBe('2026-12-01');
    expect(result[6].date).toBe('2026-12-07');
  });

  it('формирует 84 дня для тепловой карты', () => {
    const result = getActivityHistory(
      habits,
      [],
      84,
      '2026-12-14'
    );

    expect(result).toHaveLength(84);
  });
});

describe('getPeriodStats', () => {
  it('рассчитывает процент от общего числа привычек', () => {
    const history = getActivityHistory(
      habits,
      [
        completion('1', '2026-12-01'),
        completion('2', '2026-12-01'),
        completion('1', '2026-12-02'),
      ],
      2,
      '2026-12-02'
    );

    const result = getPeriodStats(history);

    expect(result.total).toBe(4);
    expect(result.completed).toBe(3);
    expect(result.percentage).toBe(75);
    expect(result.perfectDays).toBe(1);
  });

  it('обрабатывает пустую историю', () => {
    expect(getPeriodStats([])).toEqual({
      total: 0,
      completed: 0,
      percentage: 0,
      activeDays: 0,
      perfectDays: 0,
    });
  });
});

describe('getStreakStats', () => {
  it('не прерывает серию незавершённым сегодняшним днём', () => {
    const result = getStreakStats(
      [habits[0]],
      [
        completion('1', '2026-12-01'),
        completion('1', '2026-12-02'),
      ],
      '2026-12-03'
    );

    expect(result.current).toBe(2);
    expect(result.best).toBe(2);
  });

  it('прерывает серию пропущенным прошедшим днём', () => {
    const result = getStreakStats(
      [habits[0]],
      [
        completion('1', '2026-12-01'),
        completion('1', '2026-12-02'),
      ],
      '2026-12-04'
    );

    expect(result.current).toBe(0);
    expect(result.best).toBe(2);
  });

  it('увеличивает серию после выполнения сегодня', () => {
    const result = getStreakStats(
      [habits[0]],
      [
        completion('1', '2026-12-01'),
        completion('1', '2026-12-02'),
        completion('1', '2026-12-03'),
      ],
      '2026-12-03'
    );

    expect(result.current).toBe(3);
    expect(result.best).toBe(3);
  });

  it('возвращает нулевую серию без привычек', () => {
    expect(
      getStreakStats([], [], '2026-12-01')
    ).toEqual({
      current: 0,
      best: 0,
    });
  });
});

describe('getActivityLevel', () => {
  it('отличает отсутствие привычек от невыполнения', () => {
    expect(
      getActivityLevel(
        getDailyStats([], [], '2026-12-01')
      )
    ).toBe(0);

    expect(
      getActivityLevel(
        getDailyStats(habits, [], '2026-12-01')
      )
    ).toBe(1);
  });

  it('возвращает максимальный уровень при 100%', () => {
    const day = getDailyStats(
      habits,
      [
        completion('1', '2026-12-01'),
        completion('2', '2026-12-01'),
      ],
      '2026-12-01'
    );

    expect(getActivityLevel(day)).toBe(5);
  });
});
