function findPivot(nums: number[]): number {
  const last = nums[nums.length - 1];
  let low = 0;
  let high = nums.length - 1;

  while (low < high) {
    const mid = Math.floor((low + high) / 2);

    if (nums[mid] > last) {
      low = mid + 1;
    } else {
      high = mid;
    }
  }

  return low;
}

function binarySearch(
  nums: number[],
  target: number,
  low: number,
  high: number,
): number {
  while (low <= high) {
    const mid = Math.floor((low + high) / 2);

    if (nums[mid] === target) {
      return mid;
    } else if (nums[mid] > target) {
      high = mid - 1;
    } else {
      low = mid + 1;
    }
  }

  return -1;
}

/** Returns the index of `target` in the rotated sorted array `nums`, or -1. */
export function search(nums: number[], target: number): number {
  const pivot = findPivot(nums);
  const last = nums[nums.length - 1];

  return target <= last
    ? binarySearch(nums, target, pivot, nums.length - 1)
    : binarySearch(nums, target, 0, pivot - 1);
}
