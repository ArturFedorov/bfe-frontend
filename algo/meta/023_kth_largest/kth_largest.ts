class MinHeap {
  private a: number[] = [];

  get size() {
    return this.a.length;
  }

  peek(): number | undefined {
    return this.a[0];
  }

  push(x: number): void {
    this.a.push(x);
    this.up(this.a.length - 1);
  }

  pop(): number | undefined {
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
      if (a[p] <= a[i]) break;
      [a[p], a[i]] = [a[i], a[p]];
      i = p;
    }
  }

  private down(i: number): void {
    const a = this.a;
    const n = a.length;

    while (true) {
      let s = i;
      const l = 2 * i + 1;
      const r = 2 * i + 2;

      if (l < n && a[l] < a[s]) s = l;
      if (r < n && a[r] < a[s]) s = r;
      if (s === i) break;
      [a[s], a[i]] = [a[i], a[s]];
      i = s;
    }
  }
}

/** Returns the k-th largest element of `nums` (may reorder `nums`). */
export function findKthLargest(nums: number[], k: number): number {
  const heap = new MinHeap();

  for (const x of nums) {
    if (heap.size < k) heap.push(x);
    else if (x > heap.peek()!) {
      heap.pop();
      heap.push(x);
    }
  }

  return heap.peek()!;
}
