export function mostFrequent<T extends string | number>(items: readonly T[]): T | undefined {
  if (items.length === 0 ) return undefined;

  const counts = new Map<T, number>();

  for (const item of items) {
    counts.set(item, (counts.get(item) ?? 0) + 1);
  }

  return [...counts].reduce((best, next) => best[1] < next[1] ? next : best)[0];
}