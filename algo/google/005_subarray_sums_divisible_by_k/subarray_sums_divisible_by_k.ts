/** Counts contiguous non-empty subarrays whose sum is divisible by k. */
export function subarraysDivByK(nums: number[], k: number): number {
  const seen = new Map<number, number>();
  seen.set(0, 1);

  let prefixMod = 0;
  let count = 0;

  for (const num of nums) {
    prefixMod = (((prefixMod + num) % k) + k) % k;
    count += seen.get(prefixMod) ?? 0;
    seen.set(prefixMod, (seen.get(prefixMod) ?? 0) + 1);
  }

  return count;
}
