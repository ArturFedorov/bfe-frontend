import { findMin } from './find_min_rotated';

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

function rotate(sorted: number[], r: number): number[] {
  return [...sorted.slice(r), ...sorted.slice(0, r)];
}

describe('findMin', () => {
  it('[3, 4, 5, 1, 2] -> 1', () => {
    expect(findMin([3, 4, 5, 1, 2])).toBe(1);
  });

  it('[4, 5, 6, 7, 0, 1, 2] -> 0', () => {
    expect(findMin([4, 5, 6, 7, 0, 1, 2])).toBe(0);
  });

  it('not rotated: [11, 13, 15, 17] -> 11', () => {
    expect(findMin([11, 13, 15, 17])).toBe(11);
  });

  it('handles a single element', () => {
    expect(findMin([42])).toBe(42);
  });

  it('handles two elements in both orders', () => {
    expect(findMin([1, 2])).toBe(1);
    expect(findMin([2, 1])).toBe(1);
  });

  it('minimum at the last index', () => {
    expect(findMin([2, 3, 4, 5, 1])).toBe(1);
  });

  it('handles negatives and 32-bit extremes', () => {
    expect(findMin([-3, -1, 0, 2 ** 31 - 1, -(2 ** 31), -7])).toBe(-(2 ** 31));
    expect(findMin([5, -10, -4])).toBe(-10);
  });

  it('every rotation of a small sorted array', () => {
    const sorted = [-8, -3, 0, 1, 4, 9, 15, 22, 30];
    for (let r = 0; r < sorted.length; r++) {
      expect(findMin(rotate(sorted, r))).toBe(-8);
    }
  });

  it('uses O(log n) reads on large rotated arrays', () => {
    const n = 100_000;
    const sorted = Array.from({ length: n }, (_, i) => 2 * i - n);
    for (const r of [0, 1, 2, 50_000, 61_803, n - 2, n - 1]) {
      const { arr, reads } = counted(rotate(sorted, r));
      expect(findMin(arr)).toBe(-n);
      expect(reads()).toBeLessThanOrEqual(2 * Math.log2(n) + 5);
    }
  });
});
