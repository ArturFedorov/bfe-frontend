import { coinChange } from './coin_change';

describe('coinChange', () => {
  it('[1,2,5], 11 -> 3', () => {
    expect(coinChange([1, 2, 5], 11)).toBe(3);
  });

  it('[2], 3 -> -1', () => {
    expect(coinChange([2], 3)).toBe(-1);
  });

  it('amount 0 needs no coins', () => {
    expect(coinChange([1], 0)).toBe(0);
    expect(coinChange([7, 3], 0)).toBe(0);
  });

  it('greedy largest-first is not optimal', () => {
    expect(coinChange([1, 3, 4], 6)).toBe(2);
    expect(coinChange([1, 5, 6, 9], 11)).toBe(2);
  });

  it('single coin equal to the amount', () => {
    expect(coinChange([1], 1)).toBe(1);
    expect(coinChange([9, 4], 9)).toBe(1);
  });

  it('every coin larger than the amount', () => {
    expect(coinChange([5, 10], 3)).toBe(-1);
  });

  it('unsorted coins', () => {
    expect(coinChange([2, 5, 10, 1], 27)).toBe(4);
    expect(coinChange([474, 83, 404, 3], 264)).toBe(8);
  });

  it('coin values near 2^31 - 1 do not break indexing', () => {
    expect(coinChange([1, 2147483647], 2)).toBe(2);
    expect(coinChange([2147483647], 2)).toBe(-1);
  });

  it('impossible amount from coins sharing a common factor', () => {
    expect(coinChange([4, 6], 7)).toBe(-1);
  });

  it('large amounts (~10^4) defeat exponential recursion', () => {
    expect(coinChange([3, 7, 405, 436], 8839)).toBe(25);
    expect(coinChange([7, 13], 9999)).toBe(771);
    expect(coinChange([2, 4, 6, 8], 9999)).toBe(-1);
  });
});
