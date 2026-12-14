import { mincostToHireWorkers } from './min_cost_hire_k_workers';

describe('mincostToHireWorkers', () => {
  it('quality [10,20,5], wage [70,50,30], k=2 -> 105', () => {
    expect(mincostToHireWorkers([10, 20, 5], [70, 50, 30], 2)).toBeCloseTo(
      105,
      5,
    );
  });

  it('quality [3,1,10,10,1], wage [4,8,2,2,7], k=3 -> 30.66667', () => {
    expect(
      mincostToHireWorkers([3, 1, 10, 10, 1], [4, 8, 2, 2, 7], 3),
    ).toBeCloseTo(30.66667, 5);
  });

  it('k=1 hires the cheapest single worker', () => {
    expect(mincostToHireWorkers([5, 1, 9], [50, 40, 30], 1)).toBeCloseTo(30, 5);
  });

  it('k=n pays everyone at the highest ratio', () => {
    // ratios 2, 3, 1.5 -> 3 * (4 + 2 + 6)
    expect(mincostToHireWorkers([4, 2, 6], [8, 6, 9], 3)).toBeCloseTo(36, 5);
  });

  it('single worker', () => {
    expect(mincostToHireWorkers([7], [13], 1)).toBeCloseTo(13, 5);
  });

  it('equal ratios: cost is ratio times the smallest qualities', () => {
    expect(
      mincostToHireWorkers([1, 2, 3, 4, 5], [2, 4, 6, 8, 10], 3),
    ).toBeCloseTo(12, 5);
  });

  it('a low-ratio, high-quality worker can be worse than a high-ratio one', () => {
    // {q1,w10} sets ratio 10 -> 10 * 101 = 1010, while the two q=100 workers
    // at ratio 1.5 cost 1.5 * 200 = 300.
    expect(mincostToHireWorkers([1, 100, 100], [10, 100, 150], 2)).toBeCloseTo(
      300,
      5,
    );
  });

  it('removes the highest quality when a better ratio leader appears', () => {
    expect(
      mincostToHireWorkers([10, 20, 5, 1, 30], [20, 30, 25, 9, 31], 2),
    ).toBeCloseTo(54, 5);
  });

  it('large input (n=10^4) in O(n log n)', () => {
    let seed = 857;
    const rand = (m: number) => {
      seed = (seed * 16807) % 2147483647;
      return seed % m;
    };
    const n = 10_000;
    const quality = Array.from({ length: n }, () => 1 + rand(10_000));
    const wage = Array.from({ length: n }, () => 1 + rand(10_000));
    expect(mincostToHireWorkers(quality, wage, 500)).toBeCloseTo(
      324868.23980572703,
      4,
    );
  });
});
