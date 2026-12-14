/** Returns, for each index, the product of all other elements (no division). */
export function productExceptSelf(nums: number[]): number[] {
  // answer[i] = (product of everything left of i) * (product of everything right of i).
  const n = nums.length;
  const answer = new Array<number>(n);
  let prefix = 1;
  for (let i = 0; i < n; i++) {
    answer[i] = prefix;
    prefix *= nums[i];
  }
  let suffix = 1;
  for (let i = n - 1; i >= 0; i--) {
    answer[i] *= suffix;
    suffix *= nums[i];
  }
  return answer;
}
