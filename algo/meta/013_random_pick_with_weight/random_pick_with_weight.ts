/** Picks index i with probability w[i] / sum(w), using one Math.random() per pick. */
export class WeightedPicker {
  private prefix: number[] = [];

  constructor(w: number[]) {
    let sum = 0;
    for (const num of w) {
      sum += num;
      this.prefix.push(sum);
    }
  }

  /** Returns a random index weighted by w. */
  pickIndex(): number {
    const total = this.prefix[this.prefix.length - 1];
    const target = Math.floor(Math.random() * total) + 1;

    let low = 0;
    let high = this.prefix.length - 1;

    while (low < high) {
      const mid = Math.floor((low + high) / 2);

      if (this.prefix[mid] < target) {
        low = mid + 1;
      } else {
        high = mid;
      }
    }

    return low;
  }
}
