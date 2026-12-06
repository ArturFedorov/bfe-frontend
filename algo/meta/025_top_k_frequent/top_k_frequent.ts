import { Heap } from '../_shared/heap';

/** Returns the k most frequent values in `nums`, in any order. */
export function topKFrequent(nums: number[], k: number): number[] {
  const map = new Map<number, number>();

  for (const num of nums) {
    map.set(num, (map.get(num) || 0) + 1);
  }

  const heap = new Heap<[number, number]>((a, b) => a[1] < b[1]);

  for (const [num, count] of map) {
    if (heap.size < k) {
      heap.push([num, count]);
    } else if (count > heap.peek()![1]) {
      heap.pop();
      heap.push([num, count]);
    }
  }

  return heap.toArray().map((v) => v[0]);
}
