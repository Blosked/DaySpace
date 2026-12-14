
export function hashString(value: string): number {
  let hash = 2166136261;

  for (let i = 0; i < value.length; i++) {
    hash ^= value.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }

  return hash >>> 0;
}

export function getDailyItem<T>(
  items: readonly T[],
  seed: string
): T {
  if (items.length === 0) {
    throw new Error('Список элементов пуст');
  }

  const index = hashString(seed) % items.length;

  return items[index]!;
}

export function getRandomItem<T>(
  items: readonly T[]
): T {
  if (items.length === 0) {
    throw new Error('Список элементов пуст');
  }

  const index = Math.floor(
    Math.random() * items.length
  );

  return items[index]!;
}

export function rollDice(): number {
  return Math.floor(Math.random() * 6) + 1;
}
