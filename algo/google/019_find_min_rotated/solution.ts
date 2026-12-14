/** Returns the minimum of a rotated sorted array of distinct values in O(log n). */
export function findMin(nums: number[]): number {
  let lo = 0;
  let hi = nums.length - 1;
  // The minimum is the only element smaller than the last one in its suffix:
  // if nums[mid] > nums[hi], the drop lies to the right of mid.
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (nums[mid] > nums[hi]) lo = mid + 1;
    else hi = mid;
  }
  return nums[lo];
}
