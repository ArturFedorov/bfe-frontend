class Heap<T> {
  private a: T[] = [];
  // cmp(a, b) < 0 means a should sit above b
  constructor(private cmp: (a: T, b: T) => number) {}

  get size(): number {
    return this.a.length;
  }
  peek(): T | undefined {
    return this.a[0];
  }
  toArray(): T[] {
    return [...this.a];
  }

  push(x: T): void {
    this.a.push(x);
    this.up(this.a.length - 1);
  }

  pop(): T | undefined {
    const a = this.a;
    if (a.length === 0) return undefined;
    const top = a[0];
    const last = a.pop()!;
    if (a.length > 0) {
      a[0] = last;
      this.down(0);
    }
    return top;
  }

  private up(i: number): void {
    const a = this.a;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (this.cmp(a[p], a[i]) <= 0) break;
      [a[p], a[i]] = [a[i], a[p]];
      i = p;
    }
  }

  private down(i: number): void {
    const a = this.a,
      n = a.length;
    while (true) {
      let b = i;
      const l = 2 * i + 1,
        r = 2 * i + 2;
      if (l < n && this.cmp(a[l], a[b]) < 0) b = l;
      if (r < n && this.cmp(a[r], a[b]) < 0) b = r;
      if (b === i) break;
      [a[b], a[i]] = [a[i], a[b]];
      i = b;
    }
  }
}

/** Returns the k points closest to the origin (any order). */
export function kClosest(points: number[][], k: number): number[][] {
  const dist = (p: number[]) => p[0] * p[0] + p[1] * p[1];

  const heap = new Heap<number[]>((a, b) => dist(b) - dist(a));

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
