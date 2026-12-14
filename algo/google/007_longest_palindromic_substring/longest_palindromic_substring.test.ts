import { longestPalindrome } from './longest_palindromic_substring';

const isPalindrome = (t: string): boolean => t === [...t].reverse().join('');

// Ties allow any answer: check it is a palindromic substring of the max length.
const expectLongest = (s: string, maxLen: number): void => {
  const result = longestPalindrome(s);
  expect(result.length).toBe(maxLen);
  expect(s.includes(result)).toBe(true);
  expect(isPalindrome(result)).toBe(true);
};

describe('longestPalindrome', () => {
  it("'babad' -> 'bab' or 'aba'", () => {
    expect(['bab', 'aba']).toContain(longestPalindrome('babad'));
  });

  it("'cbbd' -> 'bb' (even length)", () => {
    expect(longestPalindrome('cbbd')).toBe('bb');
  });

  it('single character', () => {
    expect(longestPalindrome('a')).toBe('a');
  });

  it('no repeated characters -> any single character', () => {
    expectLongest('ac', 1);
    expectLongest('abcdef', 1);
  });

  it('whole string is a palindrome', () => {
    expect(longestPalindrome('racecar')).toBe('racecar');
    expect(longestPalindrome('abba')).toBe('abba');
  });

  it('all identical characters', () => {
    expect(longestPalindrome('aaaa')).toBe('aaaa');
  });

  it('palindrome in the middle', () => {
    expect(longestPalindrome('forgeeksskeegfor')).toBe('geeksskeeg');
  });

  it('palindrome at the very end', () => {
    expect(longestPalindrome('xyzabcba')).toBe('abcba');
  });

  it('palindrome at the very start', () => {
    expect(longestPalindrome('noonxyz')).toBe('noon');
  });

  it('digits and mixed case are distinct characters', () => {
    expect(longestPalindrome('Aa1221bB')).toBe('1221');
  });

  it('large input (~6000 chars) in quadratic time', () => {
    const m = 3000;
    const s = 'a'.repeat(m) + 'bc' + 'a'.repeat(m);
    expectLongest(s, m);
  });
});
