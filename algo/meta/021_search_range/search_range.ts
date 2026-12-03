/** Returns [first, last] index of `target` in sorted `nums`, or [-1, -1]. */
export function searchRange(nums: number[], target: number): [number, number] {
  if (nums.length === 0) return [-1, -1];

  let low = 0;
  let high = nums.length - 1;

  while (low < high) {
    const mid = Math.floor((low + high) / 2);

    if (nums[mid] < target) {
      low = mid + 1;
    } else {
      high = mid;
    }
  }

  if (nums[low] !== target) return [-1, -1];

  const first = low;

  high = nums.length - 1;

  while (low < high) {
    const mid = Math.ceil((low + high) / 2);

    if (nums[mid] > target) {
      high = mid - 1;
    } else {
      low = mid;
    }
  }

  return [first, low];
}
