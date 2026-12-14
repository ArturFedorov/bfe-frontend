import { longestIncreasingPath } from './longest_increasing_path_matrix';

/** Builds a rows x cols grid whose values increase along a boustrophedon snake. */
function snake(rows: number, cols: number): number[][] {
  return Array.from({ length: rows }, (_, r) =>
    Array.from({ length: cols }, (_, c) =>
      r % 2 === 0 ? r * cols + c : r * cols + (cols - 1 - c),
    ),
  );
}

describe('longestIncreasingPath', () => {
  it('example 1 -> 4', () => {
    expect(
      longestIncreasingPath([
        [9, 9, 4],
        [6, 6, 8],
        [2, 1, 1],
      ]),
    ).toBe(4);
  });

  it('example 2 -> 4', () => {
    expect(
      longestIncreasingPath([
        [3, 4, 5],
        [3, 2, 6],
        [2, 2, 1],
      ]),
    ).toBe(4);
  });

  it('single cell', () => {
    expect(longestIncreasingPath([[1]])).toBe(1);
  });

  it('all equal values -> 1', () => {
    expect(
      longestIncreasingPath([
        [7, 7, 7],
        [7, 7, 7],
      ]),
    ).toBe(1);
  });

  it('single row and single column', () => {
    expect(longestIncreasingPath([[1, 2, 3, 2, 1]])).toBe(3);
    expect(longestIncreasingPath([[5], [4], [3], [9]])).toBe(3);
  });

  it('diagonal steps are not allowed', () => {
    expect(
      longestIncreasingPath([
        [1, 9],
        [9, 2],
      ]),
    ).toBe(2);
  });

  it('path may turn corners', () => {
    expect(
      longestIncreasingPath([
        [1, 2, 3],
        [8, 9, 4],
        [7, 6, 5],
      ]),
    ).toBe(9);
  });

  it('large values up to 2^31 - 1', () => {
    expect(
      longestIncreasingPath([
        [0, 2147483647],
        [1, 2147483646],
      ]),
    ).toBe(4);
  });

  it('small snake', () => {
    expect(longestIncreasingPath(snake(3, 4))).toBe(12);
  });

  it('large 200 x 200 snake (40 000-cell path) without stack overflow', () => {
    expect(longestIncreasingPath(snake(200, 200))).toBe(40_000);
  });
});
