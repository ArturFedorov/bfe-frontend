import { rob } from './house_robber';

describe('rob', () => {
  it('[1,2,3,1] -> 4', () => {
    expect(rob([1, 2, 3, 1])).toBe(4);
  });

  it('[2,7,9,3,1] -> 12', () => {
    expect(rob([2, 7, 9, 3, 1])).toBe(12);
  });

  it('[2,1,1,2] -> 4 (skips two houses in a row)', () => {
    expect(rob([2, 1, 1, 2])).toBe(4);
  });

  it('single house', () => {
    expect(rob([7])).toBe(7);
    expect(rob([0])).toBe(0);
  });

  it('two houses takes the larger', () => {
    expect(rob([3, 9])).toBe(9);
    expect(rob([9, 3])).toBe(9);
  });

  it('all zeros', () => {
    expect(rob([0, 0, 0, 0])).toBe(0);
  });

  it('greedy picking the largest first fails', () => {
    // Greedy grabs 10 and is blocked from both 9s; optimal is 9 + 9 = 18.
    expect(rob([9, 10, 9])).toBe(18);
    expect(rob([5, 1, 1, 5])).toBe(10);
  });

  it('alternating high / low values', () => {
    expect(rob([100, 1, 100, 1, 100, 1])).toBe(300);
    expect(rob([1, 100, 1, 100, 1, 100])).toBe(300);
  });

  it('equal values take every other house', () => {
    expect(rob([4, 4, 4, 4, 4])).toBe(12);
    expect(rob([4, 4, 4, 4])).toBe(8);
  });

  it('large input (10^5) in linear time without deep recursion', () => {
    const n = 100_000;
    expect(rob(new Array<number>(n).fill(1))).toBe(n / 2);
    // Pattern 400,1,1 repeated: every 400 plus the trailing 1 is optimal.
    const pattern = Array.from({ length: n - 1 }, (_, i) =>
      i % 3 === 0 ? 400 : 1,
    );
    expect(rob(pattern)).toBe(((n - 1) / 3) * 400 + 1);
  });
});
