/** Returns the k-th positive integer missing from the strictly increasing `arr`. */
export function findKthPositive(arr: number[], k: number): number {
  let low = 0;
  let high = arr.length;

  while (low < high) {
    const mid = Math.floor((low + high) / 2);

    const missing = arr[mid] - mid - 1;

    if (missing < k) {
      low = mid + 1;
    } else {
      high = mid;
    }
  }

  return low + k;
}
