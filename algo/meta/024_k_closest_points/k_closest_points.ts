import { Heap } from '../../_shared/heap';

/** Returns the k points closest to the origin (any order). */
export function kClosest(points: number[][], k: number): number[][] {
  const dist = (p: number[]) => p[0] * p[0] + p[1] * p[1];

  const heap = new Heap<number[]>((x, y) => dist(x) > dist(y));

  for (const p of points) {
    if (heap.size < k) {
      heap.push(p);
    } else if (dist(p) < dist(heap.peek()!)) {
      heap.pop();
      heap.push(p);
    }
  }

  return heap.toArray();
}
