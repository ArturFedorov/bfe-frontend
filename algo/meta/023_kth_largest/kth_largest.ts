class MinHeap {
  private a: number[] = [];

  get size(): number {
    return this.a.length;
  }
  peek(): number | undefined {
    return this.a[0];
  }

  push(x: number): void {
    const a = this.a;
    a.push(x);
    let i = a.length - 1;
    while (i > 0) {
      const p = Math.floor((i - 1) / 2);
      if (a[p] <= a[i]) break;
      [a[p], a[i]] = [a[i], a[p]];
      i = p;
    }
  }

  pop(): number | undefined {
    const a = this.a;
    if (a.length === 0) return undefined;
    const top = a[0];
    const last = a.pop()!;
    if (a.length > 0) {
      a[0] = last;
      let i = 0;
      while (true) {
        let s = i;
        const l = 2 * i + 1,
          r = 2 * i + 2;
        if (l < a.length && a[l] < a[s]) s = l;
        if (r < a.length && a[r] < a[s]) s = r;
        if (s === i) break;
        [a[s], a[i]] = [a[i], a[s]];
        i = s;
      }
    }
    return top;
  }
}

/** Returns the k-th largest element of `nums` (may reorder `nums`). */
export function findKthLargest(nums: number[], k: number): number {
  const heap = new MinHeap();

  for (const x of nums) {
    if (heap.size < k) {
      heap.push(x);
    } else if (x > heap.peek()!) {
      heap.pop();
      heap.push(x);
    }
  }

  return heap.peek()!;
}
