/** Set of distinct integers with O(1) insert, remove and uniform getRandom. */
export class RandomizedSet {
  private arr: number[] = [];
  private idx = new Map<number, number>();

  insert(val: number): boolean {
    if (this.idx.has(val)) return false;
    this.idx.set(val, this.arr.length);
    this.arr.push(val);

    return true;
  }

  /** Removes `val`; returns true if it was present. */
  remove(val: number): boolean {
    const index = this.idx.get(val);
    if (index === undefined) return false;

    const lastElement = this.arr[this.arr.length - 1];

    this.arr[index] = lastElement;
    if (lastElement !== val) {
      this.idx.set(lastElement, index);
    }

    this.arr.pop();
    this.idx.delete(val);

    return true;
  }

  /** Returns a uniformly random element (set is non-empty). */
  getRandom(): number {
    return this.arr[Math.floor(Math.random() * this.arr.length)];
  }
}
