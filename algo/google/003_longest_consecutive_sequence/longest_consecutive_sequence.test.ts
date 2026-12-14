import { longestConsecutive } from './longest_consecutive_sequence';

describe('longestConsecutive', () => {
  it('[100,4,200,1,3,2] -> 4', () => {
    expect(longestConsecutive([100, 4, 200, 1, 3, 2])).toBe(4);
  });

  it('[0,3,7,2,5,8,4,6,0,1] -> 9', () => {
    expect(longestConsecutive([0, 3, 7, 2, 5, 8, 4, 6, 0, 1])).toBe(9);
  });

  it('empty array -> 0', () => {
    expect(longestConsecutive([])).toBe(0);
  });

  it('single element -> 1', () => {
    expect(longestConsecutive([42])).toBe(1);
  });

  it('duplicates count once', () => {
    expect(longestConsecutive([1, 2, 0, 1])).toBe(3);
    expect(longestConsecutive([7, 7, 7])).toBe(1);
  });

  it('negative numbers and crossing zero', () => {
    expect(longestConsecutive([-3, -1, -2, 0, 1, 10])).toBe(5);
  });

  it('no two values consecutive', () => {
    expect(longestConsecutive([10, 30, 20, 50])).toBe(1);
  });

  it('extreme values do not merge', () => {
    expect(longestConsecutive([-1e9, 1e9, 0, 1])).toBe(2);
  });

  it('two runs, the later one longer', () => {
    expect(longestConsecutive([1, 2, 3, 50, 51, 52, 53, 54])).toBe(5);
  });

  it('large input (10^5 shuffled run) in linear time', () => {
    const n = 100_000;
    // 7919 is coprime with n, so this is a permutation of 0..n-1.
    const nums = Array.from({ length: n }, (_, i) => (i * 7919) % n);
    expect(longestConsecutive(nums)).toBe(n);

    const descending = Array.from({ length: n }, (_, i) => n - i);
    expect(longestConsecutive(descending)).toBe(n);
  });
});
