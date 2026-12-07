import { describe, expect, test, it } from 'vitest'
import { clamp } from './clamp.js';

describe('normal cases', () => {
  it('should return n when within the range', () => {
    expect(clamp(5, 0, 10)).toBe(5);
  });
  it('should clamp up to the range', () => {
    expect(clamp(-3, 0, 10)).toBe(0);
  });
  it('should clamp down to the range', () => {
    expect(clamp(42, 0, 10)).toBe(10);
  });

  it('should handle negatives', () => {
    expect(clamp(-7, -10, -5)).toBe(-7);
    expect(clamp(2, -10, -5)).toBe(-5);
    expect(clamp(-12, -10, -5)).toBe(-10);
  });

  it('should handle decimals', () => {
    expect(clamp(8.8, 5.2, 10.6)).toBe(8.8);
    expect(clamp(2.4, 5.2, 10.6)).toBe(5.2);
    expect(clamp(13.1, 5.2, 10.6)).toBe(10.6);
  });
});

describe('limit tests', () => {
  it('should handle when n = min', () => {
    expect(clamp(5, 5, 15)).toBe(5);
  });
    it('should handle when n = max', () => {
    expect(clamp(15, 5, 15)).toBe(15);
  });
});

describe('error cases', () => {
  it('should error when min > max', () => {
    expect(() => clamp(5, 10, 0)).toThrow('invalid range');
  })
});