
import {
  describe,
  expect,
  it,
  beforeEach,
  afterEach,
  vi,
} from 'vitest';

import {
  isValidBirthDate,
  calculateAge,
  getZodiacSign,
} from './profile';

beforeEach(() => {
  vi.useFakeTimers();

  vi.setSystemTime(
    new Date(2026, 11, 14, 12, 0, 0)
  );
});

afterEach(() => {
  vi.useRealTimers();
});

describe('isValidBirthDate', () => {
  it('accepts a valid birth date', () => {
    expect(
      isValidBirthDate('2000-05-15')
    ).toBe(true);
  });

  it('rejects future dates', () => {
    expect(
      isValidBirthDate('2027-01-01')
    ).toBe(false);
  });

  it('rejects invalid dates', () => {
    expect(
      isValidBirthDate('2026-02-30')
    ).toBe(false);
  });

  it('rejects empty values', () => {
    expect(
      isValidBirthDate('')
    ).toBe(false);
  });

  it('rejects dates older than 120 years', () => {
    expect(
      isValidBirthDate('1900-01-01')
    ).toBe(false);
  });

  it('accepts a valid leap day', () => {
    expect(
      isValidBirthDate('2000-02-29')
    ).toBe(true);
  });
});

describe('calculateAge', () => {
  it('calculates age correctly', () => {
    expect(
      calculateAge('2000-05-15')
    ).toBe(26);
  });

  it('accounts for an upcoming birthday', () => {
    expect(
      calculateAge('2000-12-25')
    ).toBe(25);
  });

  it('handles birthday today', () => {
    expect(
      calculateAge('2000-12-14')
    ).toBe(26);
  });

  it('handles invalid dates', () => {
    expect(
      calculateAge('invalid')
    ).toBeNull();
  });
});

describe('getZodiacSign', () => {
  it('returns the correct zodiac sign', () => {
    expect(
      getZodiacSign('2000-05-15')
    ).toBe('Телец');
  });

  it('handles zodiac boundaries', () => {
    expect(
      getZodiacSign('2000-03-20')
    ).toBe('Рыбы');

    expect(
      getZodiacSign('2000-03-21')
    ).toBe('Овен');
  });

  it('handles Capricorn across years', () => {
    expect(
      getZodiacSign('2000-12-25')
    ).toBe('Козерог');

    expect(
      getZodiacSign('2000-01-10')
    ).toBe('Козерог');
  });

  it('handles invalid dates', () => {
    expect(
      getZodiacSign('invalid')
    ).toBeNull();
  });
});
