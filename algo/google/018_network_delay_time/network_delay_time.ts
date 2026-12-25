import { Heap } from '../../_shared/heap';

/** Returns the time for a signal from k to reach all n nodes, or -1 if some node is unreachable. */
export function networkDelayTime(
  times: number[][],
  n: number,
  k: number,
): number {
  const graph = new Map<number, Array<[number, number]>>();

  for (const [u, v, w] of times) {
    if (!graph.has(u)) graph.set(u, []);
    graph.get(u)!.push([v, w]);
  }

  const dist = new Array(n + 1).fill(Infinity);
  dist[k] = 0;

  const heap = new Heap<[number, number]>((a, b) => a[0] < b[0]);
  heap.push([0, k]);

  while (heap.size > 0) {
    const [d, u] = heap.pop()!;
    if (d > dist[u]) continue;

    for (const [v, w] of graph.get(u) ?? []) {
      if (d + w < dist[v]) {
        dist[v] = d + w;
        heap.push([dist[v], v]);
      }
    }
  }

  let max = 0;

  for (let i = 1; i <= n; i++) {
    if (dist[i] === Infinity) return -1;
    max = Math.max(max, dist[i]);
  }

  return max;
}
