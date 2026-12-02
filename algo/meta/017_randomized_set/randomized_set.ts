/** Set of distinct integers with O(1) insert, remove and uniform getRandom. */
export class RandomizedSet {
  private vals: number[] = [];
  private idx = new Map<number, number>();

  insert(val: number): boolean {
    if (this.idx.has(val)) return false;
    this.idx.set(val, this.vals.length);
    this.vals.push(val);
    return true;
  }

  /** Removes `val`; returns true if it was present. */
  remove(val: number): boolean {
    const idx = this.idx.get(val);
    if (idx === undefined) return false;

    const lastElement = this.vals[this.vals.length - 1];
    this.vals[idx] = lastElement;
    if (val !== lastElement) {
      this.idx.set(lastElement, idx);
    }

    this.vals.pop();
    this.idx.delete(val);

    return true;
  }

  /** Returns a uniformly random element (set is non-empty). */
  getRandom(): number {
    return this.vals[Math.floor(Math.random() * this.vals.length)];
  }
}
