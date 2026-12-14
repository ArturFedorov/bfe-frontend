import { splitArray } from './split_array_largest_sum';

describe('splitArray', () => {
  it('[7, 2, 5, 10, 8], k=2 -> 18', () => {
    expect(splitArray([7, 2, 5, 10, 8], 2)).toBe(18);
  });

  it('[1, 2, 3, 4, 5], k=2 -> 9', () => {
    expect(splitArray([1, 2, 3, 4, 5], 2)).toBe(9);
  });

  it('[1, 4, 4], k=3 -> 4', () => {
    expect(splitArray([1, 4, 4], 3)).toBe(4);
  });

  it('k=1 returns the total sum', () => {
    expect(splitArray([3, 1, 4, 1, 5, 9], 1)).toBe(23);
  });

  it('k=n returns the maximum element', () => {
    expect(splitArray([3, 1, 4, 1, 5, 9], 6)).toBe(9);
  });

  it('single element', () => {
    expect(splitArray([7], 1)).toBe(7);
  });

  it('zeros are allowed', () => {
    expect(splitArray([0, 0, 0, 0], 2)).toBe(0);
    expect(splitArray([0, 5, 0, 5, 0], 2)).toBe(5);
  });

  it('one huge element dominates', () => {
    expect(splitArray([1, 1, 1, 1_000_000, 1, 1], 3)).toBe(1_000_000);
  });

  it('mixed values', () => {
    expect(splitArray([2, 3, 1, 2, 4, 3], 5)).toBe(4);
    expect(
      splitArray([10, 5, 13, 4, 8, 4, 5, 11, 14, 9, 16, 10, 20, 8], 8),
    ).toBe(25);
  });

  it('large input (n=10^5, big k) defeats the O(n^2 * k) DP', () => {
    const n = 100_000;
    expect(splitArray(new Array<number>(n).fill(1), 1000)).toBe(100);
    expect(splitArray(new Array<number>(n).fill(10_000), 50)).toBe(20_000_000);
    const ramp = Array.from({ length: n }, (_, i) => (i % 1000) + 1);
    // Each 1000-block sums to 500500; 100 blocks fit exactly into k=100 parts.
    expect(splitArray(ramp, 100)).toBe(500_500);
  });
});
