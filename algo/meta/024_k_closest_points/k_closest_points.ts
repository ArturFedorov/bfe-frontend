import { Heap } from '../../_shared/heap';

/** Returns the k points closest to the origin (any order). */
export function kClosest(points: number[][], k: number): number[][] {
  const heap = new Heap<[number, number[]]>((x, y) => x[0] > y[0]);

  for (const point of points) {
    const [x, y] = point;
    const dist = x * x + y * y;

    if (heap.size < k) {
      heap.push([dist, point]);
    } else if (dist < heap.peek()![0]) {
      heap.pop();
      heap.push([dist, point]);
    }
  }

  return heap.toArray().map(([, point]) => point);
}
