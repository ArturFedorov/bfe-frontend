import { KthLargest } from './kth_largest_stream';

/** Reference: sort a copy descending and take index k - 1. */
function bruteKth(scores: number[], k: number): number {
  return [...scores].sort((a, b) => b - a)[k - 1];
}

describe('KthLargest', () => {
  it('runs the first README example', () => {
    const kth = new KthLargest(3, [4, 5, 8, 2]);
    expect(kth.add(3)).toBe(4);
    expect(kth.add(5)).toBe(5);
    expect(kth.add(10)).toBe(5);
    expect(kth.add(9)).toBe(8);
    expect(kth.add(4)).toBe(8);
  });

  it('counts duplicates (second README example)', () => {
    const kth = new KthLargest(4, [7, 7, 7, 7, 8, 3]);
    expect(kth.add(2)).toBe(7);
    expect(kth.add(10)).toBe(7);
    expect(kth.add(9)).toBe(7);
    expect(kth.add(9)).toBe(8);
  });

  it('starts from an empty stream with k = 1', () => {
    const kth = new KthLargest(1, []);
    expect(kth.add(-3)).toBe(-3);
    expect(kth.add(-2)).toBe(-2);
    expect(kth.add(-4)).toBe(-2);
    expect(kth.add(0)).toBe(0);
    expect(kth.add(4)).toBe(4);
  });

  it('handles k = nums.length + 1 (first add completes the window)', () => {
    const kth = new KthLargest(3, [5, 1]);
    expect(kth.add(3)).toBe(1);
    expect(kth.add(0)).toBe(1);
    expect(kth.add(2)).toBe(2);
  });

  it('ignores scores below the current answer', () => {
    const kth = new KthLargest(2, [10, 20, 30]);
    expect(kth.add(1)).toBe(20);
    expect(kth.add(-100)).toBe(20);
    expect(kth.add(25)).toBe(25);
  });

  it('handles negative scores', () => {
    const kth = new KthLargest(2, [-1, -5, -3]);
    expect(kth.add(-4)).toBe(-3);
    expect(kth.add(-2)).toBe(-2);
    expect(kth.add(-10)).toBe(-2);
  });

  it('handles all-equal scores', () => {
    const kth = new KthLargest(3, [5, 5, 5]);
    expect(kth.add(5)).toBe(5);
    expect(kth.add(4)).toBe(5);
    expect(kth.add(6)).toBe(5);
  });

  it('keeps independent instances separate', () => {
    const a = new KthLargest(1, [1]);
    const b = new KthLargest(1, [100]);
    expect(a.add(2)).toBe(2);
    expect(b.add(3)).toBe(100);
  });

  it('matches a brute force on a pseudo-random stream', () => {
    let seed = 7;
    const next = () => {
      seed = (seed * 16807) % 2147483647; // Park-Miller: exact in doubles
      return (seed % 201) - 100;
    };
    for (const k of [1, 2, 5, 17]) {
      const initial = Array.from({ length: 20 }, next);
      const scores = [...initial];
      const kth = new KthLargest(k, initial);
      for (let i = 0; i < 300; i++) {
        const v = next();
        scores.push(v);
        expect(kth.add(v)).toBe(bruteKth(scores, k));
      }
    }
  });

  it('is unaffected when the caller later empties nums', () => {
    const nums = [1, 2, 3];
    const kth = new KthLargest(2, nums);
    nums.length = 0;
    expect(kth.add(0)).toBe(2);
  });

  it('handles 10^5 initial scores and 10^5 adds with k = 5·10^4', () => {
    const n = 100_000;
    const k = 50_000;
    // A permutation of 0..n-1 (7919 is coprime with 10^5).
    const nums = Array.from({ length: n }, (_, i) => (i * 7919) % n);
    const start = performance.now();
    const kth = new KthLargest(k, nums);
    // After adding n + i, the scores are 0..n+i, so the k-th largest is n + i - k + 1.
    let ok = true;
    for (let i = 0; i < n; i++) {
      if (kth.add(n + i) !== n + i - k + 1) ok = false;
    }
    expect(ok).toBe(true);
    expect(performance.now() - start).toBeLessThan(1000);
  });
});
