
import {
  describe,
  expect,
  it,
  vi,
} from 'vitest';

import {
  hashString,
  getDailyItem,
  getRandomItem,
  rollDice,
} from './daily';

describe('hashString', () => {
  it('returns deterministic values', () => {
    expect(
      hashString('2026-12-14')
    ).toBe(
      hashString('2026-12-14')
    );
  });
});

describe('getDailyItem', () => {
  const items = ['First', 'Second', 'Third'];

  it('returns the same item for the same date', () => {
    expect(
      getDailyItem(items, '2026-12-14')
    ).toBe(
      getDailyItem(items, '2026-12-14')
    );
  });

  it('returns an item from the collection', () => {
    expect(items).toContain(
      getDailyItem(items, '2026-12-14')
    );
  });

  it('handles empty collections', () => {
    expect(
      () => getDailyItem([], '2026-12-14')
    ).toThrow();
  });
});

describe('getRandomItem', () => {
  it('returns an existing item', () => {
    const items = ['First', 'Second', 'Third'];

    expect(items).toContain(
      getRandomItem(items)
    );
  });

  it('handles empty collections', () => {
    expect(
      () => getRandomItem([])
    ).toThrow();
  });
});

describe('rollDice', () => {
  it('returns the minimum possible value', () => {
    const random = vi
      .spyOn(Math, 'random')
      .mockReturnValue(0);

    try {
      expect(rollDice()).toBe(1);
    } finally {
      random.mockRestore();
    }
  });

  it('returns the maximum possible value', () => {
    const random = vi
      .spyOn(Math, 'random')
      .mockReturnValue(0.999999);

    try {
      expect(rollDice()).toBe(6);
    } finally {
      random.mockRestore();
    }
  });

  it('always returns an integer from 1 to 6', () => {
    for (let index = 0; index < 100; index++) {
      const result = rollDice();

      expect(Number.isInteger(result)).toBe(true);
      expect(result).toBeGreaterThanOrEqual(1);
      expect(result).toBeLessThanOrEqual(6);
    }
  });
});
