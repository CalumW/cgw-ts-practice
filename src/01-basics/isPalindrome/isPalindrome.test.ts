import { describe, expect, it } from 'vitest'
import { isPalindrome } from './isPalindrome.js';

describe('normal cases', () => {
  it('should handle odd length palindrome', () => {
    expect(isPalindrome('racecar')).toBe(true);
  });

  it('should handle even length palindrome', () => {
    expect(isPalindrome('raccar')).toBe(true);
  });

  it('should handle longer phrases', () => {
    expect(isPalindrome('A man, a plan, a canal: Panama')).toBe(true);
  });

  it('should ignore case', () => {
    expect(isPalindrome('hEllOolLeH')).toBe(true);
  });

  it('should treat empty space as a palindrome', () => {
    expect(isPalindrome('')).toBe(true);
  });

  it('should return false for non-palindromes', () => {
    expect(isPalindrome('hello')).toBe(false);
    expect(isPalindrome('this is not a palindrome')).toBe(false);
  });      
});

describe('string cleaning behaviour', () => {
  it('check extreme white space', () => {
    expect(isPalindrome('      ')).toBe(true);
  });

  it('check when punctuation cleaning would make a difference', () => {
    expect(isPalindrome('No lemon, no melon')).toBe(true);
  });

  it('check mix of digits and letters', () => {
    expect(isPalindrome('1a2 2a1')).toBe(true);
  });

  it('check non-palindrome that survives cleaning', () => {
    expect(isPalindrome('race a car')).toBe(false);
  });

  it('check non-palindrome that trips up cleaning', () => {
    expect(isPalindrome('0P')).toBe(false);
  });
});

describe('extreme cases', () => {
  it('should handle all punctuation inputs', () => {
    expect(isPalindrome('.?!?.')).toBe(true);
  });

  it('should handle all digits', () => {
    expect(isPalindrome('123454321')).toBe(true);
  });

  it('should handle single character', () => {
    expect(isPalindrome('a')).toBe(true);
  });

  it('check when only difference is in the middle', () => {
    expect(isPalindrome('abca')).toBe(false);
  });

  it('check when differs at the end', () => {
    expect(isPalindrome('abcdb')).toBe(false);
  });

  it('handle two character non-palindrome', () => {
    expect(isPalindrome('ab')).toBe(false);
  });
});