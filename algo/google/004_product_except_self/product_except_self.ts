import { i } from 'vite/dist/node/chunks/moduleRunnerTransport';

/** Returns, for each index, the product of all other elements (no division). */
export function productExceptSelf(nums: number[]): number[] {
  const n = nums.length;
  const result = new Array<number>(n).fill(1);

  let leftProduct = 1;

  for (let i = 0; i < n; i++) {
    result[i] *= leftProduct;
    leftProduct *= nums[i];
  }

  let rightProduct = 1;

  for (let j = n - 1; j >= 0; j--) {
    result[j] *= rightProduct;
    rightProduct *= nums[j];
  }

  return result;
}
