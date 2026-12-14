/** Returns the maximum sum of non-adjacent elements of nums. */
export function rob(nums: number[]): number {
  // best(i) = max(best(i-1), best(i-2) + nums[i]); keep only the last two values.
  let prev2 = 0;
  let prev1 = 0;
  for (const num of nums) {
    const current = Math.max(prev1, prev2 + num);
    prev2 = prev1;
    prev1 = current;
  }
  return prev1;
}
