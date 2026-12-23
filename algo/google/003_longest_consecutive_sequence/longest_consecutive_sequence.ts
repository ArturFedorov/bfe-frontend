/** Returns the length of the longest run of consecutive integers present in nums. */
export function longestConsecutive(nums: number[]): number {
  const set = new Set<number>(nums);
  let best = 0;

  for (const x of nums) {
    if (set.has(x - 1)) continue;

    let length = 1;
    while (set.has(x + length)) length++;
    best = Math.max(best, length);
  }

  return best;
}
