/** Counts contiguous non-empty subarrays whose sum is divisible by k. */
export function subarraysDivByK(nums: number[], k: number): number {
  // Equal prefix remainders bound a divisible subarray; normalise negatives into 0..k-1.
  const counts = new Array<number>(k).fill(0);
  counts[0] = 1;
  let rem = 0;
  let total = 0;
  for (const num of nums) {
    rem = (((rem + num) % k) + k) % k;
    total += counts[rem];
    counts[rem]++;
  }
  return total;
}
