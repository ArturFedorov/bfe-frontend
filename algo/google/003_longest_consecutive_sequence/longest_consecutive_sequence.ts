/** Returns the length of the longest run of consecutive integers present in nums. */
export function longestConsecutive(nums: number[]): number {
  const set = new Set<number>(nums);
  let best = 0;

  for (const num of set) {
    if (set.has(num - 1)) continue;

    let current = num;
    let length = 1;

    while (set.has(current + 1)) {
      length++;
      current++;
    }

    best = Math.max(best, length);
  }

  return best;
}
