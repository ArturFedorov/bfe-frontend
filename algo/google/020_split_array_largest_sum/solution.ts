/** Returns the minimal possible largest subarray sum when splitting nums into k parts. */
export function splitArray(nums: number[], k: number): number {
  // Binary search on the answer: can we split into <= k parts each with sum <= cap?
  let lo = 0;
  let hi = 0;
  for (const x of nums) {
    lo = Math.max(lo, x);
    hi += x;
  }
  const parts = (cap: number): number => {
    let count = 1;
    let sum = 0;
    for (const x of nums) {
      if (sum + x > cap) {
        count++;
        sum = 0;
      }
      sum += x;
    }
    return count;
  };
  while (lo < hi) {
    const mid = Math.floor((lo + hi) / 2);
    if (parts(mid) <= k) hi = mid;
    else lo = mid + 1;
  }
  return lo;
}
