/** Tracks the k-th largest score in a growing stream. */
export class KthLargest {
  private readonly k: number;
  // Min-heap of the k largest scores seen so far; heap[0] is the answer.
  private readonly heap: number[] = [];

  constructor(k: number, nums: number[]) {
    this.k = k;
    for (const num of nums) this.offer(num);
  }

  /** Adds `val` to the stream and returns the current k-th largest score. */
  add(val: number): number {
    this.offer(val);
    return this.heap[0];
  }

  private offer(val: number): void {
    const heap = this.heap;
    if (heap.length < this.k) {
      heap.push(val);
      this.siftUp(heap.length - 1);
    } else if (val > heap[0]) {
      heap[0] = val;
      this.siftDown(0);
    }
  }

  private siftUp(i: number): void {
    const heap = this.heap;
    while (i > 0) {
      const parent = (i - 1) >> 1;
      if (heap[parent] <= heap[i]) break;
      [heap[parent], heap[i]] = [heap[i], heap[parent]];
      i = parent;
    }
  }

  private siftDown(i: number): void {
    const heap = this.heap;
    const n = heap.length;
    for (;;) {
      const left = 2 * i + 1;
      const right = left + 1;
      let smallest = i;
      if (left < n && heap[left] < heap[smallest]) smallest = left;
      if (right < n && heap[right] < heap[smallest]) smallest = right;
      if (smallest === i) return;
      [heap[smallest], heap[i]] = [heap[i], heap[smallest]];
      i = smallest;
    }
  }
}
