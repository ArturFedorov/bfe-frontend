/** Returns true if some subarray of length >= 2 sums to a multiple of k. */
export function checkSubarraySum(nums: number[], k: number): boolean {
  const firstIndex = new Map<number, number>([[0, -1]]);

  let remainder = 0;

  for (let j = 0; j < nums.length; j++) {
    remainder = (remainder + nums[j]) % k;
    if (firstIndex.has(remainder)) {
      if (j - firstIndex.get(remainder)! >= 2) return true;
    } else {
      firstIndex.set(remainder, j);
    }
  }

  return false;
}
