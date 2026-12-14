import { findAnagrams } from './find_all_anagrams';

describe('findAnagrams', () => {
  it("'cbaebabacd', 'abc' -> [0,6]", () => {
    expect(findAnagrams('cbaebabacd', 'abc')).toEqual([0, 6]);
  });

  it("'abab', 'ab' -> [0,1,2]", () => {
    expect(findAnagrams('abab', 'ab')).toEqual([0, 1, 2]);
  });

  it('p longer than s -> []', () => {
    expect(findAnagrams('a', 'ab')).toEqual([]);
  });

  it('s equals p', () => {
    expect(findAnagrams('abc', 'abc')).toEqual([0]);
  });

  it('same length, not an anagram', () => {
    expect(findAnagrams('abd', 'abc')).toEqual([]);
  });

  it('single-letter pattern', () => {
    expect(findAnagrams('banana', 'a')).toEqual([1, 3, 5]);
  });

  it('pattern with repeated letters needs exact multiplicities', () => {
    expect(findAnagrams('aabaab', 'aab')).toEqual([0, 1, 2, 3]);
    expect(findAnagrams('abcabc', 'aab')).toEqual([]);
  });

  it('match at the very end', () => {
    expect(findAnagrams('xxxxba', 'ab')).toEqual([4]);
  });

  it('all identical letters', () => {
    expect(findAnagrams('aaaaa', 'aa')).toEqual([0, 1, 2, 3]);
  });

  it('no shared letters', () => {
    expect(findAnagrams('xyzxyz', 'abc')).toEqual([]);
  });

  it('large input (|s| = 10^5, |p| = 5 * 10^4) in linear time', () => {
    const s = 'ab'.repeat(50_000);
    const p = 'ba'.repeat(25_000);
    const expected = Array.from({ length: 50_001 }, (_, i) => i);
    expect(findAnagrams(s, p)).toEqual(expected);

    const s2 = 'a'.repeat(99_999) + 'b';
    const p2 = 'a'.repeat(49_999) + 'b';
    expect(findAnagrams(s2, p2)).toEqual([50_000]);
  });
});
