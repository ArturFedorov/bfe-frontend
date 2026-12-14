import { DetectSquares } from './detect_squares';

/** Reference: try every side length and orientation against a count table. */
function bruteCount(points: number[][], [qx, qy]: number[]): number {
  const cnt = (x: number, y: number) =>
    points.filter(([px, py]) => px === x && py === y).length;
  let total = 0;
  for (let d = -20; d <= 20; d++) {
    if (d === 0) continue;
    for (const e of [d, -d]) {
      total += cnt(qx + d, qy) * cnt(qx, qy + e) * cnt(qx + d, qy + e);
    }
  }
  return total;
}

describe('DetectSquares', () => {
  it('runs the README example', () => {
    const ds = new DetectSquares();
    ds.add([3, 10]);
    ds.add([11, 2]);
    ds.add([3, 2]);
    expect(ds.count([11, 10])).toBe(1);
    expect(ds.count([14, 8])).toBe(0);
    ds.add([11, 2]);
    expect(ds.count([11, 10])).toBe(2);
  });

  it('does not count zero-area squares', () => {
    const ds = new DetectSquares();
    ds.add([5, 5]);
    ds.add([5, 5]);
    ds.add([5, 5]);
    expect(ds.count([5, 5])).toBe(0);
  });

  it('returns 0 on an empty structure', () => {
    expect(new DetectSquares().count([0, 0])).toBe(0);
  });

  it('ignores rectangles that are not squares', () => {
    const ds = new DetectSquares();
    ds.add([0, 0]);
    ds.add([2, 0]);
    ds.add([0, 1]);
    expect(ds.count([2, 1])).toBe(0);
  });

  it('counts squares in all four directions from the query', () => {
    const ds = new DetectSquares();
    // Plus-shaped neighbourhood around (5, 5) with side 1, plus diagonals.
    for (const [x, y] of [
      [4, 5],
      [6, 5],
      [5, 4],
      [5, 6],
      [4, 4],
      [4, 6],
      [6, 4],
      [6, 6],
    ]) {
      ds.add([x, y]);
    }
    expect(ds.count([5, 5])).toBe(4);
  });

  it('multiplies duplicate counts at every corner', () => {
    const ds = new DetectSquares();
    for (let i = 0; i < 2; i++) ds.add([0, 1]);
    for (let i = 0; i < 3; i++) ds.add([1, 0]);
    for (let i = 0; i < 4; i++) ds.add([1, 1]);
    expect(ds.count([0, 0])).toBe(24);
  });

  it('handles points on the grid boundary', () => {
    const ds = new DetectSquares();
    ds.add([0, 1000]);
    ds.add([1000, 0]);
    ds.add([1000, 1000]);
    expect(ds.count([0, 0])).toBe(1);
    expect(ds.count([1000, 1000])).toBe(0);
  });

  it('does not store query points', () => {
    const ds = new DetectSquares();
    ds.add([1, 0]);
    ds.add([0, 1]);
    expect(ds.count([1, 1])).toBe(0);
    expect(ds.count([0, 0])).toBe(0);
    ds.add([1, 1]);
    expect(ds.count([0, 0])).toBe(1);
  });

  it('matches a brute force on pseudo-random points', () => {
    const ds = new DetectSquares();
    const points: number[][] = [];
    let seed = 9;
    const next = () => {
      seed = (seed * 16807) % 2147483647; // Park-Miller: exact in doubles
      return seed % 6;
    };
    for (let i = 0; i < 300; i++) {
      const p = [next(), next()];
      ds.add(p);
      points.push(p);
      if (i % 10 === 9) {
        const q = [next(), next()];
        expect(ds.count(q)).toBe(bruteCount(points, q));
      }
    }
  });

  it('handles a doubled 45×45 grid and 2000 queries quickly', () => {
    const side = 45;
    const ds = new DetectSquares();
    const start = performance.now();
    for (let copy = 0; copy < 2; copy++) {
      for (let x = 0; x < side; x++) {
        for (let y = 0; y < side; y++) ds.add([x, y]);
      }
    }
    const inRange = (v: number) => v >= 0 && v < side;
    let ok = true;
    for (let q = 0; q < 2000; q++) {
      const qx = (q * 7) % side;
      const qy = (q * 13) % side;
      // Every lattice corner exists twice, so each square contributes 2^3 = 8.
      let expected = 0;
      for (let d = 1; d < side; d++) {
        const ys = (inRange(qy + d) ? 1 : 0) + (inRange(qy - d) ? 1 : 0);
        const xs = (inRange(qx + d) ? 1 : 0) + (inRange(qx - d) ? 1 : 0);
        expected += 8 * xs * ys;
      }
      if (ds.count([qx, qy]) !== expected) ok = false;
    }
    expect(ok).toBe(true);
    expect(performance.now() - start).toBeLessThan(1000);
  });
});
