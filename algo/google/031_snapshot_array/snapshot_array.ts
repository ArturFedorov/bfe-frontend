/** Array of integers whose past states can be read back by snapshot id. */
export class SnapshotArray {
  constructor(length: number) {
    // TODO: implement
    throw new Error('Not implemented');
  }

  /** Writes `val` into slot `index` of the live array. */
  set(index: number, val: number): void {
    // TODO: implement
    throw new Error('Not implemented');
  }

  /** Takes a snapshot and returns its id (0, 1, 2, ...). */
  snap(): number {
    // TODO: implement
    throw new Error('Not implemented');
  }

  /** Returns the value slot `index` held when snapshot `snapId` was taken. */
  get(index: number, snapId: number): number {
    // TODO: implement
    throw new Error('Not implemented');
  }
}
