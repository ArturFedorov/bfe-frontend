import { findRedundantConnection } from './redundant_connection';

describe('findRedundantConnection', () => {
  it('finds the edge closing a triangle', () => {
    expect(
      findRedundantConnection([
        [1, 2],
        [1, 3],
        [2, 3],
      ]),
    ).toEqual([2, 3]);
  });

  it('returns the last cycle edge in input order', () => {
    expect(
      findRedundantConnection([
        [1, 2],
        [2, 3],
        [3, 4],
        [1, 4],
        [1, 5],
      ]),
    ).toEqual([1, 4]);
  });

  it('returns a cycle edge listed before a non-cycle edge', () => {
    // Cycle 2-3-4; [1, 2] and [4, 5] are tree edges listed after it.
    expect(
      findRedundantConnection([
        [2, 3],
        [3, 4],
        [2, 4],
        [1, 2],
        [4, 5],
      ]),
    ).toEqual([2, 4]);
  });

  it('returns a chain edge when the extra edge comes first', () => {
    // [1, 4] is listed first; the cycle is closed by [3, 4].
    expect(
      findRedundantConnection([
        [1, 4],
        [1, 2],
        [2, 3],
        [3, 4],
        [4, 5],
      ]),
    ).toEqual([3, 4]);
  });

  it('handles a cycle that is closed by merging two separate components', () => {
    // Components {1,2,3} and {4,5,6} are joined by [3, 4], then [1, 6] closes the cycle.
    expect(
      findRedundantConnection([
        [1, 2],
        [2, 3],
        [4, 5],
        [5, 6],
        [3, 4],
        [1, 6],
      ]),
    ).toEqual([1, 6]);
  });

  it('ignores a long tail after the cycle', () => {
    expect(
      findRedundantConnection([
        [1, 2],
        [2, 3],
        [1, 3],
        [3, 4],
        [4, 5],
        [5, 6],
        [6, 7],
      ]),
    ).toEqual([1, 3]);
  });

  it('handles a star with one extra spoke-to-spoke edge', () => {
    expect(
      findRedundantConnection([
        [1, 2],
        [1, 3],
        [1, 4],
        [3, 4],
        [1, 5],
      ]),
    ).toEqual([3, 4]);
  });

  it('returns the edge object as given (same orientation)', () => {
    const edges = [
      [1, 2],
      [2, 3],
      [1, 3],
    ];
    expect(findRedundantConnection(edges)).toBe(edges[2]);
  });

  it('handles 10^5 nodes with the cycle near the front of a long chain', () => {
    const n = 100_000;
    const k = 100;
    // Extra edge first, then the chain 1-2-...-n in order.
    const edges: number[][] = [[k, k + 50]];
    for (let i = 1; i < n; i++) edges.push([i, i + 1]);
    expect(findRedundantConnection(edges)).toEqual([k + 49, k + 50]);
  });

  it('handles 10^5 nodes in an order that builds long union-find chains', () => {
    const n = 100_000;
    // Chain edges listed from the far end, then the closing edge.
    const edges: number[][] = [];
    for (let i = n - 1; i >= 2; i--) edges.push([i, i + 1]);
    edges.push([1, n]);
    edges.push([1, 2]);
    expect(findRedundantConnection(edges)).toEqual([1, 2]);
  });
});
