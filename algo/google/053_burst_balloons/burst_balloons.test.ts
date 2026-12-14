import { maxCoins } from './burst_balloons';

/** Tries every burst order — only for tiny inputs. */
function bruteForce(nums: number[]): number {
  if (nums.length === 0) {
    return 0;
  }
  let best = 0;
  for (let i = 0; i < nums.length; i++) {
    const left = i > 0 ? nums[i - 1] : 1;
    const right = i < nums.length - 1 ? nums[i + 1] : 1;
    const rest = [...nums.slice(0, i), ...nums.slice(i + 1)];
    best = Math.max(best, left * nums[i] * right + bruteForce(rest));
  }
  return best;
}

describe('maxCoins', () => {
  it('[3,1,5,8] -> 167', () => {
    expect(maxCoins([3, 1, 5, 8])).toBe(167);
  });

  it('[1,5] -> 10', () => {
    expect(maxCoins([1, 5])).toBe(10);
  });

  it('single balloon', () => {
    expect(maxCoins([7])).toBe(7);
    expect(maxCoins([0])).toBe(0);
  });

  it('all zeros -> 0', () => {
    expect(maxCoins([0, 0, 0])).toBe(0);
  });

  it('a zero balloon should be burst early', () => {
    // Burst 0 first (0 coins) so the 9s become neighbours: 0 + 81 + 9.
    expect(maxCoins([9, 0, 9])).toBe(90);
  });

  it('three balloons', () => {
    expect(maxCoins([2, 3, 4])).toBe(36);
  });

  it('matches brute force on small pseudo-random inputs', () => {
    let seed = 2024;
    const rand = (m: number): number => {
      seed = (seed * 48271) % 2147483647;
      return seed % m;
    };
    for (let t = 0; t < 30; t++) {
      const nums = Array.from({ length: 1 + rand(7) }, () => rand(11));
      expect(maxCoins(nums)).toBe(bruteForce(nums));
    }
  });

  it('large n = 300 of ones -> 300', () => {
    expect(maxCoins(new Array<number>(300).fill(1))).toBe(300);
  });

  it('large n = 300 of 100s runs in O(n^3)', () => {
    // Every interior burst can earn 100^3; only the last two touch the padding.
    const v = 100;
    const n = 300;
    expect(maxCoins(new Array<number>(n).fill(v))).toBe(
      (n - 2) * v ** 3 + v * v + v,
    );
  });
});
