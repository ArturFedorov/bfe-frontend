import { productExceptSelf } from './product_except_self';

// Normalise -0 to 0 so a correct answer isn't rejected over the sign of zero.
const run = (nums: number[]): number[] =>
  productExceptSelf(nums).map((x) => x + 0);

describe('productExceptSelf', () => {
  it('[1,2,3,4] -> [24,12,8,6]', () => {
    expect(run([1, 2, 3, 4])).toEqual([24, 12, 8, 6]);
  });

  it('[-1,1,0,-3,3] -> [0,0,9,0,0]', () => {
    expect(run([-1, 1, 0, -3, 3])).toEqual([0, 0, 9, 0, 0]);
  });

  it('two elements swap', () => {
    expect(run([3, 7])).toEqual([7, 3]);
  });

  it('two zeros make everything zero', () => {
    expect(run([0, 4, 0, 5])).toEqual([0, 0, 0, 0]);
  });

  it('single zero only leaves its own slot non-zero', () => {
    expect(run([2, 3, 0, 4])).toEqual([0, 0, 24, 0]);
  });

  it('negative numbers', () => {
    expect(run([-2, -3, 4])).toEqual([-12, -8, 6]);
  });

  it('all ones', () => {
    expect(run([1, 1, 1, 1, 1])).toEqual([1, 1, 1, 1, 1]);
  });

  it('zero with negatives', () => {
    expect(run([-1, 0, -2, 3])).toEqual([0, 6, 0, 0]);
  });

  it('does not depend on mutating the input', () => {
    const nums = [5, 2, 3];
    expect(run(nums)).toEqual([6, 15, 10]);
  });

  it('large input (10^5) in linear time', () => {
    const n = 100_000;
    const nums = Array.from({ length: n }, (_, i) => (i % 3 === 0 ? -1 : 1));
    const negatives = Math.ceil(n / 3);
    const total = negatives % 2 === 0 ? 1 : -1;
    const expected = nums.map((x) => total * x);
    expect(run(nums)).toEqual(expected);

    const withZero = new Array<number>(n).fill(1);
    withZero[n / 2] = 0;
    withZero[7] = 2;
    const zeroExpected = new Array<number>(n).fill(0);
    zeroExpected[n / 2] = 2;
    expect(run(withZero)).toEqual(zeroExpected);
  });
});
