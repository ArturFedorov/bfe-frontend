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

  const visited = new Set<number>();
  const heap = new Heap<[number, number]>((x, y) => x[0] < y[0]);

  heap.push([0, k]);

  while (heap.size > 0) {
    const [d, node] = heap.pop()!;
    if (visited.has(node)) continue;

    visited.add(node);

    for (const [next, w] of graph.get(node) ?? []) {
      if (d + w < dist[next]) {
        dist[next] = d + w;
        heap.push([dist[next], next]);
      }
    }
  }

  if (visited.size < n) return -1;
  let latest = 0;

  for (let node = 1; node <= n; node++) {
    latest = Math.max(latest, dist[node]);
  }

  return latest;
}
