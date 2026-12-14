import { subarraysDivByK } from './subarray_sums_divisible_by_k';

describe('subarraysDivByK', () => {
  it('[4,5,0,-2,-3,1], k=5 -> 7', () => {
    expect(subarraysDivByK([4, 5, 0, -2, -3, 1], 5)).toBe(7);
  });

  it('[5], k=9 -> 0', () => {
    expect(subarraysDivByK([5], 9)).toBe(0);
  });

  it('negative elements need remainder normalisation', () => {
    expect(subarraysDivByK([-1, 2, 9], 2)).toBe(2);
    expect(subarraysDivByK([-5], 5)).toBe(1);
  });

  it('remainders -r and k-r must match', () => {
    // prefix sums -1 and 5: remainder 4 (not -1) must pair with the seeded 0 correctly
    expect(subarraysDivByK([-1, 6], 5)).toBe(1);
    // [-5], [-3,8], [-3,8,-5]
    expect(subarraysDivByK([-3, 8, -5], 5)).toBe(3);
  });

  it('all zeros: every subarray counts', () => {
    expect(subarraysDivByK([0, 0, 0], 7)).toBe(6);
  });

  it('single element divisible', () => {
    expect(subarraysDivByK([10], 5)).toBe(1);
  });

  it('nothing divisible', () => {
    expect(subarraysDivByK([1, 1, 1], 4)).toBe(0);
  });

  it('all negative', () => {
    // [-2,-2,-2,-2] k=4: subarrays of even length -> 3 + 1 = 4
    expect(subarraysDivByK([-2, -2, -2, -2], 4)).toBe(4);
  });

  it('mixed signs with large k', () => {
    expect(subarraysDivByK([7, -7, 7, -7], 10000)).toBe(4);
  });

  it('large input (10^5) in linear time', () => {
    const n = 100_000;
    const zeros = new Array<number>(n).fill(0);
    expect(subarraysDivByK(zeros, 2)).toBe((n * (n + 1)) / 2);

    // All -1 with k=3: a subarray counts iff its length is a multiple of 3.
    const negOnes = new Array<number>(n).fill(-1);
    let expected = 0;
    for (let len = 3; len <= n; len += 3) expected += n - len + 1;
    expect(subarraysDivByK(negOnes, 3)).toBe(expected);
  });
});
