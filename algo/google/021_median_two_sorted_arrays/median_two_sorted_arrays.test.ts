import { findMedianSortedArrays } from './median_two_sorted_arrays';

/** Wraps `nums` in a Proxy that counts indexed element reads. */
function counted(nums: number[]): { arr: number[]; reads: () => number } {
  let reads = 0;
  const arr = new Proxy(nums, {
    get(target, prop, receiver) {
      if (typeof prop === 'string' && /^\d+$/.test(prop)) reads++;
      return Reflect.get(target, prop, receiver);
    },
  });
  return { arr, reads: () => reads };
}

function mergeMedian(a: number[], b: number[]): number {
  const c = [...a, ...b].sort((x, y) => x - y);
  const mid = c.length >> 1;
  return c.length % 2 === 1 ? c[mid] : (c[mid - 1] + c[mid]) / 2;
}

describe('findMedianSortedArrays', () => {
  it('[1, 3] + [2] -> 2', () => {
    expect(findMedianSortedArrays([1, 3], [2])).toBe(2);
  });

  it('[1, 2] + [3, 4] -> 2.5', () => {
    expect(findMedianSortedArrays([1, 2], [3, 4])).toBe(2.5);
  });

  it('one array empty', () => {
    expect(findMedianSortedArrays([], [1])).toBe(1);
    expect(findMedianSortedArrays([2, 3], [])).toBe(2.5);
    expect(findMedianSortedArrays([], [1, 2, 3, 4, 5])).toBe(3);
  });

  it('both single elements', () => {
    expect(findMedianSortedArrays([5], [-5])).toBe(0);
  });

  it('all of one array precedes the other', () => {
    expect(findMedianSortedArrays([1, 2, 3], [10, 11, 12, 13])).toBe(10);
    expect(findMedianSortedArrays([10, 11, 12, 13], [1, 2, 3])).toBe(10);
  });

  it('duplicates across arrays', () => {
    expect(findMedianSortedArrays([1, 1, 1], [1, 1])).toBe(1);
    expect(findMedianSortedArrays([1, 2, 2], [2, 2, 3, 4])).toBe(2);
  });

  it('negatives and extremes', () => {
    expect(findMedianSortedArrays([-(10 ** 6), -3], [-2, 10 ** 6])).toBe(-2.5);
  });

  it('matches a merge on many random small inputs', () => {
    let seed = 4;
    const rand = (m: number) => {
      seed = (seed * 16807) % 2147483647;
      return seed % m;
    };
    for (let t = 0; t < 1000; t++) {
      const m = rand(9);
      const n = rand(9);
      if (m + n === 0) continue;
      const a = Array.from({ length: m }, () => rand(21) - 10).sort(
        (x, y) => x - y,
      );
      const b = Array.from({ length: n }, () => rand(21) - 10).sort(
        (x, y) => x - y,
      );
      expect(findMedianSortedArrays(a, b)).toBe(mergeMedian(a, b));
    }
  });

  it('uses O(log(min(m, n))) reads on two large arrays', () => {
    const n = 100_000;
    const evens = Array.from({ length: n }, (_, i) => 2 * i);
    const odds = Array.from({ length: n }, (_, i) => 2 * i + 1);
    const a = counted(evens);
    const b = counted(odds);
    expect(findMedianSortedArrays(a.arr, b.arr)).toBe(99_999.5);
    expect(a.reads() + b.reads()).toBeLessThanOrEqual(
      4 * Math.ceil(Math.log2(n + 1)) + 8,
    );
  });

  it('read count depends on the shorter array only', () => {
    const small = Array.from({ length: 16 }, (_, i) => i * 7_000 + 3);
    const big = Array.from({ length: 100_001 }, (_, i) => i);
    const expected = mergeMedian(small, big);
    for (const [x, y] of [
      [small, big],
      [big, small],
    ]) {
      const a = counted(x);
      const b = counted(y);
      expect(findMedianSortedArrays(a.arr, b.arr)).toBe(expected);
      expect(a.reads() + b.reads()).toBeLessThanOrEqual(
        4 * Math.ceil(Math.log2(small.length + 1)) + 8,
      );
    }
  });
});
