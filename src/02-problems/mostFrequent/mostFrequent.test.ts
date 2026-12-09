import { describe, expect, expectTypeOf, it } from 'vitest';
import { mostFrequent } from './mostFrequent.js';

describe('mostFrequent with strings', () => {
  it.each<[string[], string]>([
    [['a', 'b', 'a', 'c', 'b', 'a'], 'a'],   // example
    [['x', 'y'], 'x'],                       // all tied
    [['c', 'a', 'b', 'a', 'b'], 'a'],        // most frequent is later
    [['a', 'b', 'b'], 'b'],                  // later higher count beats earlier
  ])('mostFrequent(%j) -> %i', (items, expected) => {
    expect(mostFrequent(items)).toBe(expected);
  });
});

describe('mostFrequent with numbers', () => {
  it.each<[number[], number]>([
    [[3, 1, 3, 1], 3],                       // tie: first to appear wins
    [[1, 2, 2, 1], 1],                       // tie, other order
    [[7], 7],                                // single
    [[5, 5, 5], 5],                          // all the same
  ])('mostFrequent(%j) -> %i', (items, expected) => {
    expect(mostFrequent(items)).toBe(expected);
  });
});

it('returns undefined for an empty array', () => {
  expect(mostFrequent([])).toBeUndefined();
});

describe('mostFrequent types', () => {
  it('returns string | undefined for a string[]', () => {
    const names: string[] = ['a', 'b'];
    expectTypeOf(mostFrequent(names)).toEqualTypeOf<string | undefined>();
  });

  it('returns number | undefined for a number[]', () => {
    const numbers: number[] = [1, 2];
    expectTypeOf(mostFrequent(numbers)).toEqualTypeOf<number | undefined>();
  });

  it('rejects arrays of objects', () => {
    // @ts-expect-error objects do not satisfy string | number
    mostFrequent([{ a: 1 }]);
  });
});

describe('mostFrequent with mixed types', () => {
  it('counts 1 and "1" separately', () => {
    expect(mostFrequent([1, '1', '1'])).toBe('1');
    expect(mostFrequent(['1', 1, 1])).toBe(1);
  });
});

describe('mostFrequent immutability', () => {
  it('does not mutate the input', () => {
    const input = Object.freeze(['a', 'b', 'a']);
    expect(mostFrequent(input)).toBe('a');
    expect(input).toEqual(['a', 'b', 'a']);
  });
});