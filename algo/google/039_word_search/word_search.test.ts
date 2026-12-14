import { exist } from './word_search';

const grid = (rows: string[]): string[][] => rows.map((r) => r.split(''));

describe('exist', () => {
  const readme = (): string[][] => grid(['ABCE', 'SFCS', 'ADEE']);

  it('finds ABCCED', () => {
    expect(exist(readme(), 'ABCCED')).toBe(true);
  });

  it('finds SEE', () => {
    expect(exist(readme(), 'SEE')).toBe(true);
  });

  it('rejects ABCB (cell reuse)', () => {
    expect(exist(readme(), 'ABCB')).toBe(false);
  });

  it('handles a 1x1 board', () => {
    expect(exist(grid(['a']), 'a')).toBe(true);
    expect(exist(grid(['a']), 'b')).toBe(false);
    expect(exist(grid(['a']), 'aa')).toBe(false);
  });

  it('is case-sensitive', () => {
    expect(exist(grid(['aB']), 'ab')).toBe(false);
    expect(exist(grid(['aB']), 'aB')).toBe(true);
  });

  it('does not move diagonally', () => {
    expect(exist(grid(['ab', 'cd']), 'ad')).toBe(false);
    expect(exist(grid(['ab', 'cd']), 'abdc')).toBe(true);
  });

  it('needs backtracking past a dead-end first branch', () => {
    // Many 'A' starts and branches dead-end before the one that reaches 'B'.
    expect(exist(grid(['AAAA', 'AAAA', 'AAAB']), 'AAAAAAAAAAAB')).toBe(true);
    expect(exist(grid(['AAAA', 'AAAA', 'AAAB']), 'AAAAAAAAAAAAB')).toBe(false);
    expect(exist(grid(['CAA', 'AAA', 'BCD']), 'AAB')).toBe(true);
  });

  it('can use every cell of the board (snake path)', () => {
    expect(exist(grid(['abc', 'fed', 'ghi']), 'abcdefghi')).toBe(true);
    expect(exist(grid(['abc', 'fed', 'ghi']), 'abcdefghij')).toBe(false);
  });

  it('rejects a word longer than the board', () => {
    expect(exist(grid(['aa', 'aa']), 'aaaaa')).toBe(false);
  });

  it('leaves the board unchanged after true and false results', () => {
    const board = readme();
    const copy = board.map((r) => [...r]);
    exist(board, 'ABCCED');
    expect(board).toEqual(copy);
    exist(board, 'ABCB');
    expect(board).toEqual(copy);
    exist(board, 'SEE');
    expect(board).toEqual(copy);
  });

  it('handles a full 6x6 board of the same letter', () => {
    const board = Array.from({ length: 6 }, () =>
      new Array<string>(6).fill('a'),
    );
    expect(exist(board, 'a'.repeat(15))).toBe(true);
    expect(board.every((row) => row.every((ch) => ch === 'a'))).toBe(true);
  });
});
