export function clamp(input: number, min: number, max: number): number {
  if (min > max) throw new Error('invalid range');

  if (input < min) return min;
  if (input > max) return max;

  return input;
}