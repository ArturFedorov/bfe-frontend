/** A vector that stores only its non-zero entries. */
export class SparseVector {
  private map = new Map<number, number>();
  constructor(nums: number[]) {
    nums.forEach((num, i) => {
      if (num !== 0) this.map.set(i, num);
    });
  }

  /** Returns the dot product of this vector and other. */
  dotProduct(other: SparseVector): number {
    const [small, big] =
      this.map.size < other.map.size
        ? [other.map, this.map]
        : [this.map, other.map];

    let sum = 0;
    for (const [index, num] of small) {
      const other = big.get(index);

      if (other !== undefined) sum += num * other;
    }

    return sum;
  }
}
