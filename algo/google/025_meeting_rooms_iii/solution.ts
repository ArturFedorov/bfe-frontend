class MinHeap<T> {
  private data: T[] = [];

  constructor(private readonly less: (a: T, b: T) => boolean) {}

  get size(): number {
    return this.data.length;
  }

  peek(): T | undefined {
    return this.data[0];
  }

  push(value: T): void {
    const d = this.data;
    d.push(value);
    let i = d.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (!this.less(d[i], d[p])) break;
      [d[i], d[p]] = [d[p], d[i]];
      i = p;
    }
  }

  pop(): T | undefined {
    const d = this.data;
    if (d.length === 0) return undefined;
    const top = d[0];
    const last = d.pop() as T;
    if (d.length > 0) {
      d[0] = last;
      let i = 0;
      for (;;) {
        const l = 2 * i + 1;
        const r = l + 1;
        let best = i;
        if (l < d.length && this.less(d[l], d[best])) best = l;
        if (r < d.length && this.less(d[r], d[best])) best = r;
        if (best === i) break;
        [d[i], d[best]] = [d[best], d[i]];
        i = best;
      }
    }
    return top;
  }
}

/** Returns the room that hosted the most meetings (lowest id on ties). */
export function mostBooked(n: number, meetings: number[][]): number {
  const sorted = [...meetings].sort((x, y) => x[0] - y[0]);
  const free = new MinHeap<number>((x, y) => x < y);
  for (let r = 0; r < n; r++) free.push(r);
  // Busy rooms ordered by (end time, room id).
  const busy = new MinHeap<[number, number]>(
    (x, y) => x[0] < y[0] || (x[0] === y[0] && x[1] < y[1]),
  );
  const count = new Array<number>(n).fill(0);

  for (const [start, end] of sorted) {
    while (busy.size > 0 && (busy.peek() as [number, number])[0] <= start) {
      free.push((busy.pop() as [number, number])[1]);
    }
    if (free.size > 0) {
      const room = free.pop() as number;
      busy.push([end, room]);
      count[room]++;
    } else {
      // Delay the meeting until the earliest room frees up; keep its duration.
      const [freeAt, room] = busy.pop() as [number, number];
      busy.push([freeAt + (end - start), room]);
      count[room]++;
    }
  }

  let best = 0;
  for (let r = 1; r < n; r++) if (count[r] > count[best]) best = r;
  return best;
}
