/** An array whose entries are integers or further nested lists. */
export type NestedList = Array<number | NestedList>;

/** Iterates the integers of a nested list in left-to-right order. */
export class NestedIterator {
  constructor(list: NestedList) {
    // TODO: implement
    throw new Error('Not implemented');
  }

  /** Returns the next integer (only called when hasNext() is true). */
  next(): number {
    // TODO: implement
    throw new Error('Not implemented');
  }

  /** Returns true while at least one integer remains. */
  hasNext(): boolean {
    // TODO: implement
    throw new Error('Not implemented');
  }
}
