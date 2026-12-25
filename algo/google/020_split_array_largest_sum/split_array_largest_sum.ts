/** Returns the minimal possible largest subarray sum when splitting nums into k parts. */
export function splitArray(nums: number[], k: number): number {
  let low = 0;
  let high = 0;

  for (const x of nums) {
    low = Math.max(low, x);
    high += x;
  }

  while (low < high) {
    const mid = Math.floor((low + high) / 2);
    if (piecesNeeded(nums, mid) <= k) {
      high = mid;
    } else {
      low = mid + 1;
    }
  }

  return low;
}

function piecesNeeded(nums: number[], cap: number): number {
  let pieces = 1;
  let sum = 0;

  for (const x of nums) {
    if (sum + x > cap) {
      pieces++;
      sum = x;
    } else {
      sum += x;
    }
  }

  return pieces;
}
