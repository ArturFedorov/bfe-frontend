import { findWords } from './word_search_ii';

const sorted = (xs: string[]): string[] => [...xs].sort();
const grid = (rows: string[]): string[][] => rows.map((r) => r.split(''));

describe('findWords', () => {
  it('finds eat and oath in the README board', () => {
    const board = grid(['oaan', 'etae', 'ihkr', 'iflv']);
    expect(sorted(findWords(board, ['oath', 'pea', 'eat', 'rain']))).toEqual([
      'eat',
      'oath',
    ]);
  });

  it('does not reuse a cell within one word', () => {
    expect(findWords(grid(['ab', 'cd']), ['abcb'])).toEqual([]);
  });

  it('handles a 1x1 board', () => {
    expect(findWords(grid(['a']), ['a'])).toEqual(['a']);
    expect(findWords(grid(['a']), ['b', 'aa'])).toEqual([]);
  });

  it('reports a word only once even if it can be traced many ways', () => {
    expect(findWords(grid(['aa', 'aa']), ['aa', 'aaa'])).toEqual(
      expect.arrayContaining(['aa', 'aaa']),
    );
    expect(findWords(grid(['aa', 'aa']), ['aa', 'aaa'])).toHaveLength(2);
  });

  it('respects the board size limit on word length', () => {
    expect(sorted(findWords(grid(['aa', 'aa']), ['aaaa', 'aaaaa']))).toEqual([
      'aaaa',
    ]);
  });

  it('finds words that are prefixes of each other', () => {
    const board = grid(['abc', 'aed', 'afg']);
    expect(
      sorted(
        findWords(board, [
          'abcdefg',
          'abc',
          'ab',
          'gfedcbaaa',
          'eaabcdgfa',
          'befa',
          'abcdefga',
        ]),
      ),
    ).toEqual(['ab', 'abc', 'abcdefg', 'befa', 'eaabcdgfa', 'gfedcbaaa']);
  });

  it('does not move diagonally', () => {
    expect(findWords(grid(['ab', 'cd']), ['ad', 'bc', 'abdc'])).toEqual([
      'abdc',
    ]);
  });

  it('handles single-row and single-column boards', () => {
    expect(sorted(findWords(grid(['abcde']), ['abc', 'edc', 'ace']))).toEqual([
      'abc',
      'edc',
    ]);
    expect(
      sorted(findWords(grid(['a', 'b', 'c']), ['cba', 'ab', 'ca'])),
    ).toEqual(['ab', 'cba']);
  });

  it('leaves the board unchanged', () => {
    const board = grid(['oaan', 'etae', 'ihkr', 'iflv']);
    const copy = board.map((r) => [...r]);
    findWords(board, ['oath', 'eat', 'oathk', 'zzz']);
    expect(board).toEqual(copy);
  });

  it('returns an empty list when nothing matches', () => {
    expect(findWords(grid(['xyz', 'uvw']), ['abc', 'xyzz', 'q'])).toEqual([]);
  });

  it('large input: 12x12 board, ~2 * 10^4 words with a shared prefix', () => {
    // 11 rows of 'a', last row 'b'..'m'.
    const letters = 'bcdefghijklm';
    const board = [
      ...Array.from({ length: 11 }, () => new Array<string>(12).fill('a')),
      letters.split(''),
    ];
    const words: string[] = [];
    for (const a of letters)
      for (const b of letters)
        for (const c of letters)
          for (const d of letters) words.push('aaaaaa' + a + b + c + d);
    for (let k = 1; k <= 10; k++) words.push('a'.repeat(k));

    // Expected: every run of a's, plus 6 a's followed by 4 consecutive letters
    // of the last row read left-to-right or right-to-left.
    const expected: string[] = [];
    for (let k = 1; k <= 10; k++) expected.push('a'.repeat(k));
    for (let i = 0; i + 4 <= letters.length; i++) {
      const run = letters.slice(i, i + 4);
      expected.push('aaaaaa' + run);
      expected.push('aaaaaa' + run.split('').reverse().join(''));
    }

    expect(sorted(findWords(board, words))).toEqual(sorted(expected));
  });
});
