/** Binary heap; `before(x, y) === true` means x belongs above y (min-heap: (x, y) => x < y). */
export class Heap<T> {
  private a: T[] = [];
  // before(x, y) === true means x belongs above y
  constructor(private before: (x: T, y: T) => boolean) {}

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
    const a = this.a;
    a.push(x);
    let i = a.length - 1;
    while (i > 0) {
      const p = Math.floor((i - 1) / 2);
      if (!this.before(a[i], a[p])) break; // parent already in place
      [a[p], a[i]] = [a[i], a[p]]; // sift up
      i = p;
    }
  }

  pop(): T | undefined {
    const a = this.a;
    if (a.length === 0) return undefined;
    const top = a[0];
    const last = a.pop()!;
    if (a.length > 0) {
      a[0] = last;
      let i = 0;
      while (true) {
        // sift down
        let b = i;
        const l = 2 * i + 1,
          r = 2 * i + 2;
        if (l < a.length && this.before(a[l], a[b])) b = l;
        if (r < a.length && this.before(a[r], a[b])) b = r;
        if (b === i) break;
        [a[b], a[i]] = [a[i], a[b]];
        i = b;
      }
    }
    return top;
  }
}
