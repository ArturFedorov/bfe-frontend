/** A vector that stores only its non-zero entries. */
export class SparseVector {
  readonly map = new Map<number, number>();

  constructor(nums: number[]) {
    for (let i = 0; i < nums.length; i++) {
      if (nums[i] !== 0) this.map.set(i, nums[i]);
    }
  }

  /** Returns the dot product of this vector and other. */
  dotProduct(other: SparseVector): number {
    const [short, long] =
      this.map.size > other.map.size
        ? [other.map, this.map]
        : [this.map, other.map];

    let sum = 0;
    for (const [k, val] of short) {
      const w = long.get(k);
      if (w !== undefined) sum += val * w;
    }

    return sum;
  }
}
