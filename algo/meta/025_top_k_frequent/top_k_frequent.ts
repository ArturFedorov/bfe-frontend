import { Heap } from '../../_shared/heap';

/** Returns the k most frequent values in `nums`, in any order. */
export function topKFrequent(nums: number[], k: number): number[] {
  const count = new Map<number, number>();
  for (const num of nums) count.set(num, (count.get(num) ?? 0) + 1);

  const heap = new Heap<[number, number]>((a, b) => a[1] < b[1]);

  for (const [num, c] of count) {
    if (heap.size < k) {
      heap.push([num, c]);
    } else if (c > heap.peek()![1]) {
      heap.pop();
      heap.push([num, c]);
    }
  }

  const result: number[] = [];

  while (heap.size > 0) result.push(heap.pop()![0]);
  return result;
}
