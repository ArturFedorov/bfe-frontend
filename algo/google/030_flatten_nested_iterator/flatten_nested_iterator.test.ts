import { NestedIterator, NestedList } from './flatten_nested_iterator';

function drain(list: NestedList): number[] {
  const it = new NestedIterator(list);
  const out: number[] = [];
  while (it.hasNext()) out.push(it.next());
  return out;
}

describe('NestedIterator', () => {
  it('runs the first README example', () => {
    expect(drain([[1, 1], 2, [1, 1]])).toEqual([1, 1, 2, 1, 1]);
  });

  it('flattens nested levels in order', () => {
    expect(drain([1, [4, [6]]])).toEqual([1, 4, 6]);
  });

  it('skips empty inner lists', () => {
    expect(drain([[], [[]], 3, [[], 4]])).toEqual([3, 4]);
  });

  it('reports no elements for lists made only of empty lists', () => {
    const it = new NestedIterator([[[]], [], [[], [[]]]]);
    expect(it.hasNext()).toBe(false);
    expect(it.hasNext()).toBe(false);
  });

  it('handles an empty top-level list', () => {
    expect(drain([])).toEqual([]);
  });

  it('handles a flat list, including zero and negatives', () => {
    expect(drain([0, -1, 5, -1_000_000, 1_000_000])).toEqual([
      0, -1, 5, -1_000_000, 1_000_000,
    ]);
  });

  it('allows next() without a preceding hasNext()', () => {
    const it = new NestedIterator([[], [7, [8]], [[9]]]);
    expect(it.next()).toBe(7);
    expect(it.next()).toBe(8);
    expect(it.next()).toBe(9);
    expect(it.hasNext()).toBe(false);
  });

  it('treats repeated hasNext() calls as idempotent', () => {
    const it = new NestedIterator([[[1]], [], 2]);
    expect(it.hasNext()).toBe(true);
    expect(it.hasNext()).toBe(true);
    expect(it.next()).toBe(1);
    expect(it.hasNext()).toBe(true);
    expect(it.hasNext()).toBe(true);
    expect(it.next()).toBe(2);
    expect(it.hasNext()).toBe(false);
  });

  it('does not mutate the input', () => {
    const list: NestedList = [1, [2, [3, []]], [], 4];
    const snapshot = JSON.stringify(list);
    expect(drain(list)).toEqual([1, 2, 3, 4]);
    expect(JSON.stringify(list)).toBe(snapshot);
  });

  it('runs independent iterators over the same list', () => {
    const list: NestedList = [[1, 2], [3]];
    const a = new NestedIterator(list);
    const b = new NestedIterator(list);
    expect(a.next()).toBe(1);
    expect(b.next()).toBe(1);
    expect(a.next()).toBe(2);
    expect(a.next()).toBe(3);
    expect(b.next()).toBe(2);
  });

  it('handles 10^5 levels of nesting without recursion', () => {
    const depth = 100_000;
    // [0, [1, [2, ... [depth - 1] ...]]] with an empty list at the bottom too.
    let list: NestedList = [depth - 1, []];
    for (let v = depth - 2; v >= 0; v--) list = [v, list];
    const out = drain(list);
    expect(out).toHaveLength(depth);
    expect(out.every((v, i) => v === i)).toBe(true);
  });

  it('handles 10^5 levels of nesting around a single value', () => {
    const depth = 100_000;
    let list: NestedList = [42];
    for (let i = 0; i < depth; i++) list = [list];
    expect(drain([list, 43])).toEqual([42, 43]);
  });
});
