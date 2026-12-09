export function rotateArray<T>(items: readonly T[], k: number): T[] {
  if (items.length === 0 || !Number.isInteger(k)) return [...items];
  
  const result: T[] = new Array<T>(items.length);

  // Handle when k > items.legnth
  let offset = k % items.length;

  // If offset is negative (rotate left), find equivalent positive offset
  if (offset < 0) offset = items.length + offset;

  for(const [i, item] of items.entries()) {
    // % items.length wraps around if goes past end of array
    result[(i + offset) % items.length] = item;
  }

  return result;
}
