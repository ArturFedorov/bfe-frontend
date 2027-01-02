/** Returns true if some subarray of length >= 2 sums to a multiple of k. */
export function checkSubarraySum(nums: number[], k: number): boolean {
  const firstIndex = new Map<number, number>([[0, -1]]);
  let prefix = 0;

  for (let i = 0; i < nums.length; i++) {
    prefix += nums[i];
    const rem = prefix % k;

    if (firstIndex.has(rem)) {
      if (i - firstIndex.get(rem)! >= 2) return true;
    } else {
      firstIndex.set(rem, i);
    }
  }

  return false;
}
