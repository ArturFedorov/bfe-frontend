import { longestStrChain } from './longest_string_chain';

describe('longestStrChain', () => {
  it("['a','b','ba','bca','bda','bdca'] -> 4", () => {
    expect(longestStrChain(['a', 'b', 'ba', 'bca', 'bda', 'bdca'])).toBe(4);
  });

  it("['xbc','pcxbcf','xb','cxbc','pcxbc'] -> 5", () => {
    expect(longestStrChain(['xbc', 'pcxbcf', 'xb', 'cxbc', 'pcxbc'])).toBe(5);
  });

  it("['abcd','dbqca'] -> 1 (no reordering)", () => {
    expect(longestStrChain(['abcd', 'dbqca'])).toBe(1);
  });

  it('single word', () => {
    expect(longestStrChain(['hello'])).toBe(1);
  });

  it('length jump of two breaks the chain', () => {
    expect(longestStrChain(['a', 'abc', 'abcde'])).toBe(1);
  });

  it('input order does not matter', () => {
    expect(longestStrChain(['bdca', 'bda', 'ba', 'a'])).toBe(4);
  });

  it('insertion may happen at the front, middle or end', () => {
    expect(longestStrChain(['b', 'ab', 'acb', 'acbd'])).toBe(4);
  });

  it('same-length words are never predecessors of each other', () => {
    expect(longestStrChain(['ab', 'ac', 'bc', 'ba'])).toBe(1);
  });

  it('picks the best of several branches', () => {
    expect(
      longestStrChain([
        'a',
        'ab',
        'abc',
        'z',
        'zy',
        'zyx',
        'zyxw',
        'zyxwv',
        'q',
      ]),
    ).toBe(5);
  });

  it('a chain that needs a predecessor absent from the list stops there', () => {
    expect(longestStrChain(['ksqvsyq', 'ks', 'kss', 'czvh', 'zczpzvdhx'])).toBe(
      2,
    );
  });

  it('large input: all 8191 subsequences of a 13-letter word', () => {
    const base = 'abcdefghijklm';
    const words: string[] = [];
    for (let mask = 1; mask < 1 << base.length; mask++) {
      let w = '';
      for (let i = 0; i < base.length; i++) {
        if (mask & (1 << i)) {
          w += base[i];
        }
      }
      words.push(w);
    }
    // Reverse so the longest words come first in the input.
    words.reverse();
    expect(longestStrChain(words)).toBe(13);
  });
});
