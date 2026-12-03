/** Returns the index of `target` in the rotated sorted array `nums`, or -1. */
export function search(nums: number[], target: number): number {
  const right = nums[nums.length - 1];

  let low = 0;
  let high = nums.length - 1;
  let pivot = -1;

  while (low <= high) {
    const mid = Math.floor((low + high) / 2);

    if (nums[mid] <= right) {
      pivot = mid;
      high = mid - 1;
    } else {
      low = mid + 1;
    }
  }

  if (target <= right) {
    low = pivot;
    high = nums.length - 1;
  } else {
    low = 0;
    high = pivot - 1;
  }

  while (low <= high) {
    const mid = Math.floor((low + high) / 2);

    if (nums[mid] === target) return mid;
    else if (nums[mid] < target) low = mid + 1;
    else high = mid - 1;
  }

  return -1;
}
