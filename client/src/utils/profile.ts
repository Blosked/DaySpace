
import dayjs from 'dayjs';
import customParseFormat from 'dayjs/plugin/customParseFormat';

dayjs.extend(customParseFormat);

export function isValidBirthDate(value: string): boolean {
  const birthDate = dayjs(value, 'YYYY-MM-DD', true);

  if (!birthDate.isValid()) {
    return false;
  }

  const today = dayjs().startOf('day');

  return (
    !birthDate.isAfter(today) &&
    !birthDate.isBefore(today.subtract(120, 'year'))
  );
}

export function calculateAge(value: string): number | null {
  if (!isValidBirthDate(value)) {
    return null;
  }

  return dayjs().diff(dayjs(value), 'year');
}

export function getZodiacSign(value: string): string | null {
  if (!isValidBirthDate(value)) {
    return null;
  }

  const date = dayjs(value);
  const month = date.month() + 1;
  const day = date.date();

  const signs = [
    { boundary: 20, first: 'Козерог', second: 'Водолей' },
    { boundary: 19, first: 'Водолей', second: 'Рыбы' },
    { boundary: 21, first: 'Рыбы', second: 'Овен' },
    { boundary: 20, first: 'Овен', second: 'Телец' },
    { boundary: 21, first: 'Телец', second: 'Близнецы' },
    { boundary: 22, first: 'Близнецы', second: 'Рак' },
    { boundary: 23, first: 'Рак', second: 'Лев' },
    { boundary: 23, first: 'Лев', second: 'Дева' },
    { boundary: 23, first: 'Дева', second: 'Весы' },
    { boundary: 23, first: 'Весы', second: 'Скорпион' },
    { boundary: 22, first: 'Скорпион', second: 'Стрелец' },
    { boundary: 22, first: 'Стрелец', second: 'Козерог' },
  ];

  const sign = signs[month - 1];

  return day < sign.boundary
    ? sign.first
    : sign.second;
}
