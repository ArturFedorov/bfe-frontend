import { lengthOfLIS } from './longest_increasing_subsequence';

describe('lengthOfLIS', () => {
  it('[10,9,2,5,3,7,101,18] -> 4', () => {
    expect(lengthOfLIS([10, 9, 2, 5, 3, 7, 101, 18])).toBe(4);
  });

  it('[0,1,0,3,2,3] -> 4', () => {
    expect(lengthOfLIS([0, 1, 0, 3, 2, 3])).toBe(4);
  });

  it('all equal -> 1 (strictly increasing)', () => {
    expect(lengthOfLIS([7, 7, 7, 7, 7, 7, 7])).toBe(1);
  });

  it('single element', () => {
    expect(lengthOfLIS([42])).toBe(1);
  });

  it('strictly increasing and strictly decreasing', () => {
    expect(lengthOfLIS([1, 2, 3, 4, 5])).toBe(5);
    expect(lengthOfLIS([5, 4, 3, 2, 1])).toBe(1);
  });

  it('negative numbers', () => {
    expect(lengthOfLIS([-3, -1, -2, 0, -5, 4])).toBe(4);
  });

  it('duplicates inside an increasing run do not extend it', () => {
    expect(lengthOfLIS([1, 3, 3, 3, 5, 5, 7])).toBe(4);
    expect(lengthOfLIS([2, 2, 1, 1, 3, 3])).toBe(2);
  });

  it('a later smaller start beats an early greedy choice', () => {
    expect(lengthOfLIS([100, 101, 102, 1, 2, 3, 4])).toBe(4);
    expect(lengthOfLIS([3, 4, 1, 2, 5, 6])).toBe(4);
  });

  it('zig-zag sequence', () => {
    expect(lengthOfLIS([1, 10, 2, 9, 3, 8, 4, 7])).toBe(5);
  });

  it('large input (10^5) in O(n log n)', () => {
    const n = 100_000;
    // 100 blocks of 1000 decreasing values, each block above the previous one:
    // at most one element per block fits, so the answer is 100.
    const blocks: number[] = [];
    for (let b = 0; b < 100; b++) {
      for (let j = 0; j < 1000; j++) {
        blocks.push(b * 1000 + (999 - j));
      }
    }
    expect(lengthOfLIS(blocks)).toBe(100);
    expect(lengthOfLIS(Array.from({ length: n }, (_, i) => i))).toBe(n);
  });
});
