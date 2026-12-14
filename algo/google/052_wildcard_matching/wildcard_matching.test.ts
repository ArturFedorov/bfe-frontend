import { isMatch } from './wildcard_matching';

describe('isMatch (wildcard)', () => {
  it("'aa' vs 'a' -> false", () => {
    expect(isMatch('aa', 'a')).toBe(false);
  });

  it("'aa' vs '*' -> true", () => {
    expect(isMatch('aa', '*')).toBe(true);
  });

  it("'cb' vs '?a' -> false", () => {
    expect(isMatch('cb', '?a')).toBe(false);
  });

  it("'adceb' vs '*a*b' -> true", () => {
    expect(isMatch('adceb', '*a*b')).toBe(true);
  });

  it("'acdcb' vs 'a*c?b' -> false", () => {
    expect(isMatch('acdcb', 'a*c?b')).toBe(false);
  });

  it('empty string and empty pattern', () => {
    expect(isMatch('', '')).toBe(true);
    expect(isMatch('', '***')).toBe(true);
    expect(isMatch('', '?')).toBe(false);
    expect(isMatch('a', '')).toBe(false);
  });

  it("'?' matches exactly one character", () => {
    expect(isMatch('abc', '???')).toBe(true);
    expect(isMatch('abc', '??')).toBe(false);
    expect(isMatch('abc', '????')).toBe(false);
  });

  it('consecutive stars behave like one star', () => {
    expect(isMatch('abcde', 'a***e')).toBe(true);
    expect(isMatch('abcde', '**c**')).toBe(true);
  });

  it("'*' is not a repeat operator (unlike regex)", () => {
    expect(isMatch('b', 'a*')).toBe(false);
    expect(isMatch('ab', 'a*')).toBe(true);
  });

  it('needs to backtrack past an earlier star match', () => {
    expect(isMatch('abcabczzzde', '*abc???de*')).toBe(true);
    expect(isMatch('mississippi', 'm??*ss*?i*pi')).toBe(false);
    expect(isMatch('aaaa', '***a')).toBe(true);
  });

  it('adversarial: 2000 a vs *a*a...*b defeats backtracking', () => {
    const s = 'a'.repeat(2000);
    expect(isMatch(s, '*a'.repeat(10) + '*b')).toBe(false);
    expect(isMatch(s, '*a'.repeat(999) + '*b')).toBe(false);
    expect(isMatch(s, '*a'.repeat(999) + '*')).toBe(true);
  });

  it('adversarial: long mixed input that should match', () => {
    const s = 'ab'.repeat(1000);
    expect(isMatch(s, '*' + 'a?'.repeat(500) + '*b')).toBe(true);
    expect(isMatch(s, '*' + 'a?'.repeat(500) + '*c')).toBe(false);
  });
});
