/** Array of integers whose past states can be read back by snapshot id. */
export class SnapshotArray {
  // Per index: parallel arrays of snap ids (ascending) and the value written in that snap.
  private readonly snapIds: number[][];
  private readonly values: number[][];
  private currentSnap = 0;

  constructor(length: number) {
    this.snapIds = Array.from({ length }, () => [0]);
    this.values = Array.from({ length }, () => [0]);
  }

  /** Writes `val` into slot `index` of the live array. */
  set(index: number, val: number): void {
    const ids = this.snapIds[index];
    const vals = this.values[index];
    if (ids[ids.length - 1] === this.currentSnap) {
      vals[vals.length - 1] = val;
    } else {
      ids.push(this.currentSnap);
      vals.push(val);
    }
  }

  /** Takes a snapshot and returns its id (0, 1, 2, ...). */
  snap(): number {
    return this.currentSnap++;
  }

  /** Returns the value slot `index` held when snapshot `snapId` was taken. */
  get(index: number, snapId: number): number {
    const ids = this.snapIds[index];
    // Binary search for the last write whose snap id is <= snapId (ids[0] is always 0).
    let lo = 0;
    let hi = ids.length - 1;
    while (lo < hi) {
      const mid = (lo + hi + 1) >> 1;
      if (ids[mid] <= snapId) lo = mid;
      else hi = mid - 1;
    }
    return this.values[index][lo];
  }
}
