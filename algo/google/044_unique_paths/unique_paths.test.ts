import { uniquePaths } from './unique_paths';

describe('uniquePaths', () => {
  it('3 x 7 -> 28', () => {
    expect(uniquePaths(3, 7)).toBe(28);
  });

  it('3 x 2 -> 3', () => {
    expect(uniquePaths(3, 2)).toBe(3);
  });

  it('1 x 1 -> 1', () => {
    expect(uniquePaths(1, 1)).toBe(1);
  });

  it('a single row or column has exactly one path', () => {
    expect(uniquePaths(1, 100)).toBe(1);
    expect(uniquePaths(100, 1)).toBe(1);
  });

  it('2 x n has n paths', () => {
    expect(uniquePaths(2, 2)).toBe(2);
    expect(uniquePaths(2, 50)).toBe(50);
  });

  it('is symmetric in m and n', () => {
    expect(uniquePaths(7, 3)).toBe(28);
    expect(uniquePaths(10, 20)).toBe(uniquePaths(20, 10));
    expect(uniquePaths(10, 20)).toBe(6_906_900);
  });

  it('square grids follow the central binomial coefficients', () => {
    const central = [1, 2, 6, 20, 70, 252, 924, 3432, 12870];
    for (let k = 0; k < central.length; k++) {
      expect(uniquePaths(k + 1, k + 1)).toBe(central[k]);
    }
  });

  it('17 x 17 (LeetCode-sized answer)', () => {
    expect(uniquePaths(17, 17)).toBe(601_080_390);
  });

  it('very long thin grids', () => {
    expect(uniquePaths(100_000, 2)).toBe(100_000);
    expect(uniquePaths(3, 1000)).toBe(500_500);
  });

  it('large input: answers near 2^53 stay exact', () => {
    expect(uniquePaths(29, 29)).toBe(7_648_690_600_760_440);
    expect(uniquePaths(21, 41)).toBe(4_191_844_505_805_495);
    expect(uniquePaths(41, 21)).toBe(4_191_844_505_805_495);
  });
});
