import { describe, expect, it } from 'vitest'
import { maxWindowSum } from './maxWindowSum.js';

describe('test suite', () => {
  it.each([
    [[1, 2, 3], 2, 5],
    [[2, 1, 5, 1, 3, 2], 3, 9],      // the example from the problem
    [[1, 2], 5, null],               // k longer than array
    [[1, 2, 3], 0, null],            // k too small
    [[1, 2, 3], -1, null],           // negative k
    [[], 1, null],                   // empty array
    [[4, -1, 2], 3, 5],              // k equals length
    [[3, -1, 7], 1, 7],              // k = 1
    [[-3, -1, -2], 2, -3],           // all negative
    [[10, -20, 1], 2, -10],          // a partial window would wrongly win
    [[0, 0, 0], 2, 0],               // all zeros
    [[0.5, 1.5, 1], 2, 2.5],         // decimals
    [[1, 2, 3], 2.5, null],
    [[1, 2, 3], NaN, null],
  ])('maxWindowSum(%j, %i) → %j', (nums, k, expected) => {
    expect(maxWindowSum(nums, k)).toBe(expected);
  });
});