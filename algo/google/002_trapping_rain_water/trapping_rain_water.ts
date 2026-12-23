/** Returns the total units of rain water trapped by the elevation map. */
export function trap(height: number[]): number {
  let left = 0;
  let right = height.length - 1;
  let leftMax = height[left];
  let rightMax = height[right];
  let sum = 0;

  while (left < right) {
    if (leftMax < rightMax) {
      left++;
      leftMax = Math.max(leftMax, height[left]);
      sum += leftMax - height[left];
    } else {
      right--;
      rightMax = Math.max(rightMax, height[right]);
      sum += rightMax - height[right];
    }
  }

  return sum;
}
