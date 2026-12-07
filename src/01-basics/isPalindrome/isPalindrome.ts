export function isPalindrome(input: string): boolean {
  input = input.replace(/[^a-zA-Z0-9]/g, '').toLowerCase();
  const reverse: string = input.split('').reverse().join('');
  return input === reverse;
}