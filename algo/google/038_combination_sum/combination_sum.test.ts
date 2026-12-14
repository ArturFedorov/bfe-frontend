import { combinationSum } from './combination_sum';

const normalize = (combos: number[][]): string[] =>
  combos.map((c) => [...c].sort((a, b) => a - b).join(',')).sort();

describe('combinationSum', () => {
  it('[2,3,6,7], target 7', () => {
    expect(normalize(combinationSum([2, 3, 6, 7], 7))).toEqual(
      normalize([[2, 2, 3], [7]]),
    );
  });

  it('[2,3,5], target 8', () => {
    expect(normalize(combinationSum([2, 3, 5], 8))).toEqual(
      normalize([
        [2, 2, 2, 2],
        [2, 3, 3],
        [3, 5],
      ]),
    );
  });

  it('returns [] when no combination exists', () => {
    expect(combinationSum([2], 1)).toEqual([]);
    expect(combinationSum([4, 6], 9)).toEqual([]);
  });

  it('single candidate equal to target', () => {
    expect(combinationSum([5], 5)).toEqual([[5]]);
  });

  it('single candidate reused many times', () => {
    expect(combinationSum([2], 40)).toEqual([new Array<number>(20).fill(2)]);
  });

  it('handles unsorted candidates', () => {
    expect(normalize(combinationSum([7, 3, 2], 7))).toEqual(
      normalize([[2, 2, 3], [7]]),
    );
  });

  it('ignores candidates larger than target', () => {
    expect(normalize(combinationSum([40, 3, 39], 6))).toEqual(
      normalize([[3, 3]]),
    );
  });

  it('contains no duplicate combinations and every combo sums to target', () => {
    const result = combinationSum([2, 3, 4, 5, 6, 7, 8], 20);
    const keys = normalize(result);
    expect(new Set(keys).size).toBe(keys.length);
    for (const combo of result) {
      expect(combo.reduce((s, x) => s + x, 0)).toBe(20);
    }
  });

  it('matches the partition count for [1..10], target 20', () => {
    // Partitions of 20 into parts <= 10.
    const candidates = Array.from({ length: 10 }, (_, i) => i + 1);
    const result = combinationSum(candidates, 20);
    expect(result).toHaveLength(530);
    expect(new Set(normalize(result)).size).toBe(530);
  });

  it('does not mutate the input', () => {
    const candidates = [6, 2, 3, 7];
    combinationSum(candidates, 7);
    expect(candidates).toEqual([6, 2, 3, 7]);
  });

  it('returns independent arrays', () => {
    const result = combinationSum([2, 3], 6);
    result[0].push(99);
    expect(result.filter((c) => c.includes(99))).toHaveLength(1);
  });
});
