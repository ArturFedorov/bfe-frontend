const KEY_BASE = 1001;

/** Stores grid points and counts axis-aligned squares through a query point. */
export class DetectSquares {
  private readonly counts = new Map<number, number>();
  // Distinct y values seen in each column x, so a query scans only its own column.
  private readonly columns = new Map<number, number[]>();

  /** Stores `point` ([x, y]); duplicates count separately. */
  add(point: number[]): void {
    const [x, y] = point;
    const key = x * KEY_BASE + y;
    const prev = this.counts.get(key) ?? 0;
    this.counts.set(key, prev + 1);
    if (prev === 0) {
      const column = this.columns.get(x);
      if (column) column.push(y);
      else this.columns.set(x, [y]);
    }
  }

  /** Returns the number of positive-area axis-aligned squares formed with `point`. */
  count(point: number[]): number {
    const [qx, qy] = point;
    const column = this.columns.get(qx);
    if (!column) return 0;
    let total = 0;
    // Pick the corner (qx, y) sharing the query's column; side length d = y - qy.
    for (const y of column) {
      const d = y - qy;
      if (d === 0) continue;
      const vertical = this.cnt(qx, y);
      for (const x of [qx - d, qx + d]) {
        total += vertical * this.cnt(x, qy) * this.cnt(x, y);
      }
    }
    return total;
  }

  private cnt(x: number, y: number): number {
    if (x < 0 || x >= KEY_BASE || y < 0 || y >= KEY_BASE) return 0;
    return this.counts.get(x * KEY_BASE + y) ?? 0;
  }
}
