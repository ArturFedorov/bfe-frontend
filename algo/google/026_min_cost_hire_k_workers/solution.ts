/** Returns the least total wage needed to hire exactly k workers under the ratio rule. */
export function mincostToHireWorkers(
  quality: number[],
  wage: number[],
  k: number,
): number {
  const order = quality
    .map((_, i) => i)
    .sort((x, y) => wage[x] / quality[x] - wage[y] / quality[y]);

  // Max-heap of qualities for the current k cheapest-quality workers.
  const heap: number[] = [];
  const push = (v: number): void => {
    heap.push(v);
    let i = heap.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (heap[p] >= heap[i]) break;
      [heap[p], heap[i]] = [heap[i], heap[p]];
      i = p;
    }
  };
  const pop = (): number => {
    const top = heap[0];
    const last = heap.pop() as number;
    if (heap.length > 0) {
      heap[0] = last;
      let i = 0;
      for (;;) {
        const l = 2 * i + 1;
        const r = l + 1;
        let big = i;
        if (l < heap.length && heap[l] > heap[big]) big = l;
        if (r < heap.length && heap[r] > heap[big]) big = r;
        if (big === i) break;
        [heap[big], heap[i]] = [heap[i], heap[big]];
        i = big;
      }
    }
    return top;
  };

  // The worker with the highest ratio in the group sets everyone's pay rate,
  // so sweep ratios upward and keep the k smallest qualities seen so far.
  let sumQ = 0;
  let best = Infinity;
  for (const i of order) {
    push(quality[i]);
    sumQ += quality[i];
    if (heap.length > k) sumQ -= pop();
    if (heap.length === k) {
      best = Math.min(best, (sumQ * wage[i]) / quality[i]);
    }
  }
  return best;
}
