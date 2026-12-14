/** Binary heap ordered by `before(a, b)` (true when a belongs above b). */
class Heap {
  private readonly data: number[] = [];

  constructor(private readonly before: (a: number, b: number) => boolean) {}

  get size(): number {
    return this.data.length;
  }

  peek(): number {
    return this.data[0];
  }

  push(val: number): void {
    const data = this.data;
    data.push(val);
    let i = data.length - 1;
    while (i > 0) {
      const parent = (i - 1) >> 1;
      if (!this.before(data[i], data[parent])) break;
      [data[parent], data[i]] = [data[i], data[parent]];
      i = parent;
    }
  }

  pop(): number {
    const data = this.data;
    const top = data[0];
    const last = data.pop() as number;
    if (data.length > 0) {
      data[0] = last;
      let i = 0;
      for (;;) {
        const left = 2 * i + 1;
        const right = left + 1;
        let best = i;
        if (left < data.length && this.before(data[left], data[best]))
          best = left;
        if (right < data.length && this.before(data[right], data[best]))
          best = right;
        if (best === i) break;
        [data[best], data[i]] = [data[i], data[best]];
        i = best;
      }
    }
    return top;
  }
}

/** Maintains the running median of a stream of integers. */
export class MedianFinder {
  // low: max-heap of the smaller half (may hold one extra); high: min-heap of the larger half.
  private readonly low = new Heap((a, b) => a > b);
  private readonly high = new Heap((a, b) => a < b);

  /** Adds `num` to the stream. */
  addNum(num: number): void {
    this.low.push(num);
    this.high.push(this.low.pop());
    if (this.high.size > this.low.size) this.low.push(this.high.pop());
  }

  /** Returns the median of all numbers added so far (stream is non-empty). */
  findMedian(): number {
    if (this.low.size > this.high.size) return this.low.peek();
    return (this.low.peek() + this.high.peek()) / 2;
  }
}
