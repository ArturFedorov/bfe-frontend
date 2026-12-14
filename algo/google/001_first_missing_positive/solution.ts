/** Returns the smallest positive integer missing from nums (may reorder nums). */
export function firstMissingPositive(nums: number[]): number {
  // Cyclic placement: put every value v in 1..n at index v - 1, then scan.
  const n = nums.length;
  for (let i = 0; i < n; i++) {
    while (nums[i] >= 1 && nums[i] <= n && nums[nums[i] - 1] !== nums[i]) {
      const target = nums[i] - 1;
      [nums[i], nums[target]] = [nums[target], nums[i]];
    }
  }
  for (let i = 0; i < n; i++) {
    if (nums[i] !== i + 1) return i + 1;
  }
  return n + 1;
}
