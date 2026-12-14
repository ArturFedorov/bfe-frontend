/** Minimal binary min-heap of [dist, node] pairs keyed on dist. */
class MinHeap {
  private data: Array<[number, number]> = [];

  get size(): number {
    return this.data.length;
  }

  push(item: [number, number]): void {
    const data = this.data;
    data.push(item);
    let i = data.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (data[p][0] <= data[i][0]) break;
      [data[p], data[i]] = [data[i], data[p]];
      i = p;
    }
  }

  pop(): [number, number] {
    const data = this.data;
    const top = data[0];
    const last = data.pop() as [number, number];
    if (data.length > 0) {
      data[0] = last;
      let i = 0;
      while (true) {
        const l = 2 * i + 1;
        const r = l + 1;
        let m = i;
        if (l < data.length && data[l][0] < data[m][0]) m = l;
        if (r < data.length && data[r][0] < data[m][0]) m = r;
        if (m === i) break;
        [data[m], data[i]] = [data[i], data[m]];
        i = m;
      }
    }
    return top;
  }
}

/** Returns the time for a signal from k to reach all n nodes, or -1 if some node is unreachable. */
export function networkDelayTime(
  times: number[][],
  n: number,
  k: number,
): number {
  const adj: Array<Array<[number, number]>> = Array.from(
    { length: n + 1 },
    () => [],
  );
  for (const [u, v, w] of times) adj[u].push([v, w]);

  const dist = new Array<number>(n + 1).fill(Infinity);
  dist[k] = 0;
  const heap = new MinHeap();
  heap.push([0, k]);

  // Lazy Dijkstra: skip heap entries that are stale.
  while (heap.size > 0) {
    const [d, u] = heap.pop();
    if (d > dist[u]) continue;
    for (const [v, w] of adj[u]) {
      const nd = d + w;
      if (nd < dist[v]) {
        dist[v] = nd;
        heap.push([nd, v]);
      }
    }
  }

  let answer = 0;
  for (let i = 1; i <= n; i++) answer = Math.max(answer, dist[i]);
  return answer === Infinity ? -1 : answer;
}
