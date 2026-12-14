import type { NestedList } from './flatten_nested_iterator';

export type { NestedList };

/** Iterates the integers of a nested list in left-to-right order. */
export class NestedIterator {
  // Parallel stacks of cursors: lists[i] is being read at position indices[i].
  private readonly lists: NestedList[];
  private readonly indices: number[];

  constructor(list: NestedList) {
    this.lists = [list];
    this.indices = [0];
  }

  /** Returns the next integer (only called when hasNext() is true). */
  next(): number {
    this.hasNext();
    const top = this.lists.length - 1;
    return this.lists[top][this.indices[top]++] as number;
  }

  /** Returns true while at least one integer remains. */
  hasNext(): boolean {
    // Advance lazily until the top cursor rests on an integer.
    while (this.lists.length > 0) {
      const top = this.lists.length - 1;
      const list = this.lists[top];
      const index = this.indices[top];
      if (index === list.length) {
        this.lists.pop();
        this.indices.pop();
        continue;
      }
      const item = list[index];
      if (typeof item === 'number') return true;
      this.indices[top]++;
      this.lists.push(item);
      this.indices.push(0);
    }
    return false;
  }
}
