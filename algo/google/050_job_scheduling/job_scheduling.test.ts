import { jobScheduling } from './job_scheduling';

/** Exhaustive take/skip search — only for tiny inputs. */
function bruteForce(start: number[], end: number[], profit: number[]): number {
  const n = start.length;
  let best = 0;
  for (let mask = 0; mask < 1 << n; mask++) {
    const chosen: number[] = [];
    let total = 0;
    for (let i = 0; i < n; i++) {
      if (mask & (1 << i)) {
        chosen.push(i);
        total += profit[i];
      }
    }
    const ok = chosen.every((a) =>
      chosen.every((b) => a === b || end[a] <= start[b] || end[b] <= start[a]),
    );
    if (ok) {
      best = Math.max(best, total);
    }
  }
  return best;
}

describe('jobScheduling', () => {
  it('example 1 -> 120', () => {
    expect(jobScheduling([1, 2, 3, 3], [3, 4, 5, 6], [50, 10, 40, 70])).toBe(
      120,
    );
  });

  it('example 2 -> 150', () => {
    expect(
      jobScheduling([1, 2, 3, 4, 6], [3, 5, 10, 6, 9], [20, 20, 100, 70, 60]),
    ).toBe(150);
  });

  it('example 3 -> 6', () => {
    expect(jobScheduling([1, 1, 1], [2, 3, 4], [5, 6, 4])).toBe(6);
  });

  it('single job', () => {
    expect(jobScheduling([5], [10], [42])).toBe(42);
  });

  it('a job ending at X is compatible with one starting at X', () => {
    expect(jobScheduling([1, 3], [3, 5], [4, 6])).toBe(10);
  });

  it('one long lucrative job beats many short ones', () => {
    expect(jobScheduling([1, 1, 2, 3], [10, 2, 3, 4], [100, 5, 5, 5])).toBe(
      100,
    );
  });

  it('many short jobs beat one long job', () => {
    expect(jobScheduling([1, 1, 2, 3], [4, 2, 3, 4], [10, 5, 5, 5])).toBe(15);
  });

  it('unsorted input and huge time values', () => {
    expect(
      jobScheduling(
        [900_000_000, 1, 500_000_000],
        [1_000_000_000, 600_000_000, 950_000_000],
        [7, 9, 8],
      ),
    ).toBe(16);
  });

  it('identical intervals: take only the best one', () => {
    expect(jobScheduling([2, 2, 2], [5, 5, 5], [3, 9, 4])).toBe(9);
  });

  it('matches brute force on small pseudo-random inputs', () => {
    let seed = 12345;
    const rand = (m: number): number => {
      seed = (seed * 48271) % 2147483647;
      return seed % m;
    };
    for (let t = 0; t < 50; t++) {
      const n = 1 + rand(10);
      const start: number[] = [];
      const end: number[] = [];
      const profit: number[] = [];
      for (let i = 0; i < n; i++) {
        const s = 1 + rand(20);
        start.push(s);
        end.push(s + 1 + rand(8));
        profit.push(1 + rand(50));
      }
      expect(jobScheduling(start, end, profit)).toBe(
        bruteForce(start, end, profit),
      );
    }
  });

  it('large input (10^5 shuffled jobs) in O(n log n)', () => {
    const half = 50_000;
    const start: number[] = [];
    const end: number[] = [];
    const profit: number[] = [];
    // Unit jobs [i, i+1] worth 2 each, plus decoys [i, i+2] worth 3 each:
    // two unit jobs (4) beat the decoy covering them, except at the very end,
    // where swapping the last unit job (2) for the trailing decoy (3) gains 1.
    for (let i = 0; i < half; i++) {
      start.push(i + 1);
      end.push(i + 2);
      profit.push(2);
      start.push(i + 1);
      end.push(i + 3);
      profit.push(3);
    }
    // Deterministic shuffle so the input is not pre-sorted.
    let seed = 7;
    for (let i = start.length - 1; i > 0; i--) {
      seed = (seed * 48271) % 2147483647;
      const j = seed % (i + 1);
      [start[i], start[j]] = [start[j], start[i]];
      [end[i], end[j]] = [end[j], end[i]];
      [profit[i], profit[j]] = [profit[j], profit[i]];
    }
    expect(jobScheduling(start, end, profit)).toBe(2 * half + 1);
  });
});
