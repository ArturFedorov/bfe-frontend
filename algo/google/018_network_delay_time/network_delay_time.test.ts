import { networkDelayTime } from './network_delay_time';

describe('networkDelayTime', () => {
  it('solves the LeetCode example', () => {
    expect(
      networkDelayTime(
        [
          [2, 1, 1],
          [2, 3, 1],
          [3, 4, 1],
        ],
        4,
        2,
      ),
    ).toBe(2);
  });

  it('handles a single edge', () => {
    expect(networkDelayTime([[1, 2, 1]], 2, 1)).toBe(1);
  });

  it('returns -1 when a node is unreachable (edges are directed)', () => {
    expect(networkDelayTime([[1, 2, 1]], 2, 2)).toBe(-1);
  });

  it('returns -1 for an isolated node', () => {
    expect(
      networkDelayTime(
        [
          [1, 2, 1],
          [2, 3, 1],
        ],
        4,
        1,
      ),
    ).toBe(-1);
  });

  it('returns 0 for a single node', () => {
    expect(networkDelayTime([], 1, 1)).toBe(0);
  });

  it('prefers a longer path with smaller total weight', () => {
    expect(
      networkDelayTime(
        [
          [1, 2, 10],
          [1, 3, 1],
          [3, 4, 1],
          [4, 2, 1],
        ],
        4,
        1,
      ),
    ).toBe(3);
  });

  it('handles zero-weight edges', () => {
    expect(
      networkDelayTime(
        [
          [1, 2, 0],
          [2, 3, 0],
          [3, 4, 5],
          [1, 4, 7],
        ],
        4,
        1,
      ),
    ).toBe(5);
  });

  it('takes the max over all nodes, not the last one relaxed', () => {
    expect(
      networkDelayTime(
        [
          [1, 2, 5],
          [1, 3, 1],
          [3, 4, 1],
        ],
        4,
        1,
      ),
    ).toBe(5);
  });

  it('updates a node reached early by an expensive edge', () => {
    // 5 is first seen via 1->5 (100), later improved via 1->2->3->4->5 (4).
    expect(
      networkDelayTime(
        [
          [1, 5, 100],
          [1, 2, 1],
          [2, 3, 1],
          [3, 4, 1],
          [4, 5, 1],
          [5, 6, 1],
        ],
        6,
        1,
      ),
    ).toBe(5);
  });

  it('works from a source in the middle with cycles', () => {
    expect(
      networkDelayTime(
        [
          [1, 2, 2],
          [2, 3, 2],
          [3, 1, 2],
          [3, 4, 1],
          [4, 3, 1],
        ],
        4,
        3,
      ),
    ).toBe(4);
  });

  it('handles 2·10^4 nodes and 10^5 edges (defeats Bellman-Ford)', () => {
    const n = 20_000;
    let seed = 42;
    const rand = (m: number): number => {
      seed = (seed * 48271) % 2147483647;
      return seed % m;
    };

    // Weighted chain 1 -> 2 -> ... -> n; prefix[i] = shortest distance to i.
    const prefix = new Array<number>(n + 1).fill(0);
    const chain: number[][] = [];
    for (let i = 1; i < n; i++) {
      const w = rand(101);
      chain.push([i, i + 1, w]);
      prefix[i + 1] = prefix[i] + w;
    }

    // Extra edges that never beat the chain: forward ones cost at least the
    // chain segment they skip; backward ones can't help either.
    const seen = new Set<string>();
    for (let i = 1; i < n; i++) seen.add(`${i},${i + 1}`);
    const extra: number[][] = [];
    while (extra.length < 80_000) {
      const u = 1 + rand(n);
      const v = 1 + rand(n);
      if (u === v || seen.has(`${u},${v}`)) continue;
      seen.add(`${u},${v}`);
      const w = v > u ? prefix[v] - prefix[u] + rand(5) : rand(101);
      extra.push([u, v, w]);
    }

    // Chain listed back to front so each Bellman-Ford pass advances one node.
    const times = [...extra, ...chain.reverse()];
    expect(networkDelayTime(times, n, 1)).toBe(prefix[n]);
  });
});
