import { MedianFinder } from './median_data_stream';

/** Reference: sort a copy and read the middle. */
function bruteMedian(values: number[]): number {
  const sorted = [...values].sort((a, b) => a - b);
  const mid = sorted.length >> 1;
  return sorted.length % 2 === 1
    ? sorted[mid]
    : (sorted[mid - 1] + sorted[mid]) / 2;
}

describe('MedianFinder', () => {
  it('runs the first README example', () => {
    const mf = new MedianFinder();
    mf.addNum(1);
    mf.addNum(2);
    expect(mf.findMedian()).toBe(1.5);
    mf.addNum(3);
    expect(mf.findMedian()).toBe(2);
  });

  it('runs the negative README example', () => {
    const mf = new MedianFinder();
    mf.addNum(-1);
    expect(mf.findMedian()).toBe(-1);
    mf.addNum(-2);
    expect(mf.findMedian()).toBe(-1.5);
  });

  it('returns the only element', () => {
    const mf = new MedianFinder();
    mf.addNum(42);
    expect(mf.findMedian()).toBe(42);
  });

  it('handles descending inserts', () => {
    const mf = new MedianFinder();
    const expected = [5, 4.5, 4, 3.5, 3];
    [5, 4, 3, 2, 1].forEach((v, i) => {
      mf.addNum(v);
      expect(mf.findMedian()).toBe(expected[i]);
    });
  });

  it('handles duplicates', () => {
    const mf = new MedianFinder();
    for (const v of [2, 2, 2, 2]) mf.addNum(v);
    expect(mf.findMedian()).toBe(2);
    mf.addNum(1);
    expect(mf.findMedian()).toBe(2);
    mf.addNum(1);
    mf.addNum(1);
    expect(mf.findMedian()).toBe(2);
    mf.addNum(1);
    expect(mf.findMedian()).toBe(1.5);
  });

  it('handles a mix of negatives and positives straddling zero', () => {
    const mf = new MedianFinder();
    mf.addNum(-5);
    mf.addNum(5);
    expect(mf.findMedian()).toBe(0);
    mf.addNum(-100_000);
    expect(mf.findMedian()).toBe(-5);
    mf.addNum(100_000);
    expect(mf.findMedian()).toBe(0);
  });

  it('can be queried repeatedly without changing state', () => {
    const mf = new MedianFinder();
    mf.addNum(10);
    mf.addNum(20);
    expect(mf.findMedian()).toBe(15);
    expect(mf.findMedian()).toBe(15);
    mf.addNum(30);
    expect(mf.findMedian()).toBe(20);
  });

  it('handles alternating extremes', () => {
    const mf = new MedianFinder();
    const values: number[] = [];
    for (let i = 0; i < 50; i++) {
      const v = i % 2 === 0 ? -i * 1000 : i * 1000;
      values.push(v);
      mf.addNum(v);
      expect(mf.findMedian()).toBe(bruteMedian(values));
    }
  });

  it('matches a brute force on a pseudo-random stream', () => {
    const mf = new MedianFinder();
    const values: number[] = [];
    let seed = 3;
    for (let i = 0; i < 1000; i++) {
      seed = (seed * 16807) % 2147483647; // Park-Miller: exact in doubles
      const v = (seed % 2001) - 1000;
      values.push(v);
      mf.addNum(v);
      expect(mf.findMedian()).toBe(bruteMedian(values));
    }
  });

  it('handles 2·10^5 descending inserts, each followed by findMedian', () => {
    const n = 200_000;
    const mf = new MedianFinder();
    const start = performance.now();
    let ok = true;
    for (let m = 1; m <= n; m++) {
      // Values n-1, n-2, ..., n-m: median is the mean of the ends.
      mf.addNum(n - m);
      if (mf.findMedian() !== (n - 1 + (n - m)) / 2) ok = false;
    }
    expect(ok).toBe(true);
    expect(performance.now() - start).toBeLessThan(1000);
  });
});
