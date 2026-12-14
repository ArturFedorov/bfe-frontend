/** Returns the length of the longest run of consecutive integers present in nums. */
export function longestConsecutive(nums: number[]): number {
  // Only walk forward from run starts (x - 1 absent), so each value is visited O(1) times.
  const set = new Set(nums);
  let best = 0;
  for (const x of set) {
    if (set.has(x - 1)) continue;
    let len = 1;
    while (set.has(x + len)) len++;
    best = Math.max(best, len);
  }
  return best;
}
