import { firstMissingPositive } from './first_missing_positive';

describe('firstMissingPositive', () => {
  it('[1,2,0] -> 3', () => {
    expect(firstMissingPositive([1, 2, 0])).toBe(3);
  });

  it('[3,4,-1,1] -> 2', () => {
    expect(firstMissingPositive([3, 4, -1, 1])).toBe(2);
  });

  it('[7,8,9,11,12] -> 1', () => {
    expect(firstMissingPositive([7, 8, 9, 11, 12])).toBe(1);
  });

  it('single element', () => {
    expect(firstMissingPositive([1])).toBe(2);
    expect(firstMissingPositive([2])).toBe(1);
    expect(firstMissingPositive([-5])).toBe(1);
  });

  it('complete permutation 1..n -> n+1', () => {
    expect(firstMissingPositive([5, 3, 1, 2, 4])).toBe(6);
  });

  it('duplicates do not cause infinite loops', () => {
    expect(firstMissingPositive([1, 1])).toBe(2);
    expect(firstMissingPositive([2, 2, 2, 1, 1])).toBe(3);
  });

  it('only non-positive values', () => {
    expect(firstMissingPositive([0, -1, -2147483648])).toBe(1);
  });

  it('values out of range are ignored', () => {
    expect(firstMissingPositive([2147483647, 1, 1000, 2])).toBe(3);
  });

  it('gap in the middle', () => {
    expect(firstMissingPositive([4, 1, 6, 2, 5, 7])).toBe(3);
  });

  it('large input (10^5) in linear time', () => {
    const n = 100_000;
    const missing = 77_777;
    const nums: number[] = [];
    for (let v = n; v >= 1; v--) if (v !== missing) nums.push(v);
    nums.push(-1);
    expect(firstMissingPositive(nums)).toBe(missing);

    const perm: number[] = [];
    for (let v = 1; v <= n; v++) perm.push(((v * 7919) % n) + 1);
    expect(firstMissingPositive(perm)).toBe(n + 1);
  });
});
