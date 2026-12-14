/** Returns true if the last index is reachable from index 0. */
export function canJump(nums: number[]): boolean {
  // Greedy: every index up to `farthest` is reachable.
  let farthest = 0;
  for (let i = 0; i < nums.length; i++) {
    if (i > farthest) return false;
    farthest = Math.max(farthest, i + nums[i]);
    if (farthest >= nums.length - 1) return true;
  }
  return true;
}
