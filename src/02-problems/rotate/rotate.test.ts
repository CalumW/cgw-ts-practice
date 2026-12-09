import { describe, expect, expectTypeOf, it } from 'vitest';
import { rotateArray } from './rotate.js';

describe('rotateArray with numbers', () => {
  it.each<[number[], number, number[]]>([
    [[1, 2, 3, 4, 5], 2, [4, 5, 1, 2, 3]],    // example
    [[1, 2, 3], 0, [1, 2, 3]],                // no rotation
    [[1, 2, 3], 3, [1, 2, 3]],                // full rotation
    [[1, 2, 3], 7, [3, 1, 2]],                // k larger than length
    [[1, 2, 3], -7, [2, 3, 1]],               // large negative
    [[1, 2, 3, 4, 5], -2, [3, 4, 5, 1, 2]],   // negative
    [[1, 2, 3, 4, 5], -5, [1, 2, 3, 4, 5]],   // negative full rotation
    [[], 3, []],                              // empty
    [[9], 4, [9]],                            // single element
  ])('rotateArray(%j, %i) -> %j', (items, k, expected) => {
    expect(rotateArray(items, k)).toEqual(expected);
  });

  // Non-integer k is deliberately treated as "no rotation"
  it.each<[number[], number, number[]]>([
    [[1, 2, 3], 1.5, [1, 2, 3]],
    [[1, 2, 3], NaN, [1, 2, 3]],
    [[1, 2, 3], Infinity, [1, 2, 3]],
  ])('non-integer rotateArray(%j, %f) -> %j', (items, k, expected) => {
    expect(rotateArray(items, k)).toEqual(expected);
  });
});

describe('rotateArray with strings', () => {
  it.each<[string[], number, string[]]>([
    [['a', 'b', 'c'], -1, ['b', 'c', 'a']],   // negative = left
    [['a', 'b', 'c'], 1, ['c', 'a', 'b']],    // positive = right
  ])('rotateArray(%j, %i) -> %j', (items, k, expected) => {
    expect(rotateArray(items, k)).toEqual(expected);
  });
});

describe('rotateArray behaviour', () => {
  it('does not mutate the input', () => {
    const input = Object.freeze([1, 2, 3, 4, 5]);
    rotateArray(input, 2);
    expect(input).toEqual([1, 2, 3, 4, 5]);
  });

  it('returns a new array when there is nothing to rotate', () => {
    const input = [1, 2, 3];
    expect(rotateArray(input, 0)).not.toBe(input);
    expect(rotateArray([], 3)).not.toBe(input);
  });

  it('preserves the element type', () => {
    expectTypeOf(rotateArray([1, 2, 3], 1)).toEqualTypeOf<number[]>();
    expectTypeOf(rotateArray(['a', 'b'], 1)).toEqualTypeOf<string[]>();
  });
});