function lowerBound(nums: number[], x: number): number {
  let low = 0;
  let hi = nums.length;

  while (low < hi) {
    const mid = Math.floor((low + hi) / 2);
    if (nums[mid] < x) {
      low = mid + 1;
    } else {
      hi = mid;
    }
  }

  return low;
}

/** Returns [first, last] index of `target` in sorted `nums`, or [-1, -1]. */
export function searchRange(nums: number[], target: number): [number, number] {
  const first = lowerBound(nums, target);

  if (first === nums.length || nums[first] !== target) return [-1, -1];

  return [first, lowerBound(nums, target + 1) - 1];
}
