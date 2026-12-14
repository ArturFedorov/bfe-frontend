import { isMatch } from './regex_matching';

describe('isMatch (regex)', () => {
  it("'aa' vs 'a' -> false", () => {
    expect(isMatch('aa', 'a')).toBe(false);
  });

  it("'aa' vs 'a*' -> true", () => {
    expect(isMatch('aa', 'a*')).toBe(true);
  });

  it("'ab' vs '.*' -> true", () => {
    expect(isMatch('ab', '.*')).toBe(true);
  });

  it("'aab' vs 'c*a*b' -> true (star used zero times)", () => {
    expect(isMatch('aab', 'c*a*b')).toBe(true);
  });

  it("'mississippi' vs 'mis*is*p*.' -> false", () => {
    expect(isMatch('mississippi', 'mis*is*p*.')).toBe(false);
    expect(isMatch('mississippi', 'mis*is*ip*.')).toBe(true);
  });

  it('empty string matches only all-starred patterns', () => {
    expect(isMatch('', 'a*b*.*')).toBe(true);
    expect(isMatch('', 'a')).toBe(false);
    expect(isMatch('', 'a*b')).toBe(false);
  });

  it('must match the entire string, not a substring', () => {
    expect(isMatch('abc', 'ab')).toBe(false);
    expect(isMatch('abc', 'bc')).toBe(false);
    expect(isMatch('abc', 'abc')).toBe(true);
  });

  it("'.' matches exactly one character", () => {
    expect(isMatch('abc', 'a.c')).toBe(true);
    expect(isMatch('ac', 'a.c')).toBe(false);
  });

  it("'.*' in the middle and at the end", () => {
    expect(isMatch('abcdef', 'a.*f')).toBe(true);
    expect(isMatch('ab', '.*c')).toBe(false);
    expect(isMatch('aaa', 'ab*a*c*a')).toBe(true);
  });

  it('star needs backtracking: greedy consumption would fail', () => {
    expect(isMatch('aaa', 'a*a')).toBe(true);
    expect(isMatch('aaa', 'aaaa')).toBe(false);
    expect(isMatch('a', 'ab*')).toBe(true);
    expect(isMatch('bbbba', '.*a*a')).toBe(true);
  });

  it("adversarial 'aaaaaaaaaaaaaaaaaaaab' vs 'a*a*a*a*a*a*a*a*a*c' -> false", () => {
    expect(isMatch('aaaaaaaaaaaaaaaaaaaab', 'a*a*a*a*a*a*a*a*a*c')).toBe(false);
  });

  it('adversarial beyond limits: 25 a + b vs 12 x a* + c defeats backtracking', () => {
    expect(isMatch('a'.repeat(25) + 'b', 'a*'.repeat(12) + 'c')).toBe(false);
    expect(isMatch('a'.repeat(25) + 'c', 'a*'.repeat(12) + 'c')).toBe(true);
  });
});
