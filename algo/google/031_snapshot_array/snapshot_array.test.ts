import { SnapshotArray } from './snapshot_array';

describe('SnapshotArray', () => {
  it('runs the first README example', () => {
    const arr = new SnapshotArray(3);
    arr.set(0, 5);
    expect(arr.snap()).toBe(0);
    arr.set(0, 6);
    expect(arr.get(0, 0)).toBe(5);
  });

  it('runs the second README example', () => {
    const arr = new SnapshotArray(2);
    expect(arr.snap()).toBe(0);
    expect(arr.snap()).toBe(1);
    arr.set(1, 4);
    expect(arr.get(1, 1)).toBe(0);
    expect(arr.snap()).toBe(2);
    expect(arr.get(1, 2)).toBe(4);
    expect(arr.get(1, 0)).toBe(0);
  });

  it('returns 0 for slots that were never set', () => {
    const arr = new SnapshotArray(4);
    arr.set(1, 9);
    arr.snap();
    expect(arr.get(0, 0)).toBe(0);
    expect(arr.get(3, 0)).toBe(0);
    expect(arr.get(1, 0)).toBe(9);
  });

  it('keeps only the last of several writes between snaps', () => {
    const arr = new SnapshotArray(1);
    arr.set(0, 1);
    arr.set(0, 2);
    arr.set(0, 3);
    expect(arr.snap()).toBe(0);
    arr.set(0, 4);
    arr.set(0, 5);
    expect(arr.snap()).toBe(1);
    expect(arr.get(0, 0)).toBe(3);
    expect(arr.get(0, 1)).toBe(5);
  });

  it('carries a value forward across idle snapshots', () => {
    const arr = new SnapshotArray(2);
    arr.set(0, 7);
    for (let i = 0; i < 5; i++) arr.snap();
    arr.set(0, 8);
    arr.snap();
    for (let s = 0; s < 5; s++) expect(arr.get(0, s)).toBe(7);
    expect(arr.get(0, 5)).toBe(8);
  });

  it('can set a value back to 0', () => {
    const arr = new SnapshotArray(1);
    arr.set(0, 10);
    arr.snap();
    arr.set(0, 0);
    arr.snap();
    expect(arr.get(0, 0)).toBe(10);
    expect(arr.get(0, 1)).toBe(0);
  });

  it('stores values up to 10^9', () => {
    const arr = new SnapshotArray(1);
    arr.set(0, 1_000_000_000);
    arr.snap();
    expect(arr.get(0, 0)).toBe(1_000_000_000);
  });

  it('keeps independent instances separate', () => {
    const a = new SnapshotArray(1);
    const b = new SnapshotArray(1);
    a.set(0, 1);
    expect(a.snap()).toBe(0);
    expect(b.snap()).toBe(0);
    expect(a.get(0, 0)).toBe(1);
    expect(b.get(0, 0)).toBe(0);
  });

  it('matches a full-copy reference on pseudo-random operations', () => {
    const length = 20;
    const arr = new SnapshotArray(length);
    const live: number[] = new Array(length).fill(0);
    const history: number[][] = [];
    let seed = 5;
    const next = () => {
      seed = (seed * 16807) % 2147483647; // Park-Miller: exact in doubles
      return seed;
    };
    for (let i = 0; i < 3000; i++) {
      const op = next() % 4;
      if (op <= 1) {
        const index = next() % length;
        const val = next() % 100;
        arr.set(index, val);
        live[index] = val;
      } else if (op === 2) {
        expect(arr.snap()).toBe(history.length);
        history.push([...live]);
      } else if (history.length > 0) {
        const s = next() % history.length;
        const index = next() % length;
        expect(arr.get(index, s)).toBe(history[s][index]);
      }
    }
  });

  it('handles 5·10^4 slots and 5·10^4 snapshots without copying', () => {
    const n = 50_000;
    const arr = new SnapshotArray(n);
    const start = performance.now();
    let ok = true;
    // Round r writes value r + 1 into slot r, then snaps.
    for (let r = 0; r < n; r++) {
      arr.set(r, r + 1);
      if (arr.snap() !== r) ok = false;
    }
    // Slot i holds i + 1 from snapshot i onwards, 0 before it.
    for (let q = 0; q < n; q++) {
      const index = (q * 7919) % n;
      const snapId = (q * 104_729) % n;
      const expected = snapId >= index ? index + 1 : 0;
      if (arr.get(index, snapId) !== expected) ok = false;
    }
    expect(ok).toBe(true);
    expect(performance.now() - start).toBeLessThan(1000);
  });
});
