import { carFleet } from './car_fleet';

describe('carFleet', () => {
  it('target 12, five cars -> 3 fleets', () => {
    expect(carFleet(12, [10, 8, 0, 5, 3], [2, 4, 1, 1, 3])).toBe(3);
  });

  it('a single car is one fleet', () => {
    expect(carFleet(10, [3], [3])).toBe(1);
  });

  it('cars that chain into one fleet', () => {
    expect(carFleet(100, [0, 2, 4], [4, 2, 1])).toBe(1);
  });

  it('catching up exactly at the target still merges', () => {
    expect(carFleet(10, [0, 5], [2, 1])).toBe(1);
    expect(carFleet(10, [4, 7], [2, 1])).toBe(1);
  });

  it('a faster car ahead never gets caught', () => {
    expect(carFleet(10, [0, 5], [1, 1])).toBe(2);
    expect(carFleet(10, [5, 0], [2, 1])).toBe(2);
  });

  it('a car one step short of catching up stays separate', () => {
    // car at 0 would reach the slower car only at 12, past the target
    expect(carFleet(10, [0, 6], [2, 1])).toBe(2);
  });

  it('a slow leader absorbs everyone behind it', () => {
    expect(carFleet(20, [0, 1, 2, 3, 10], [10, 9, 8, 7, 1])).toBe(1);
  });

  it('merged fleet moves at the slower speed', () => {
    // car at 6 (speed 1) blocks car at 4 (speed 3): fleet arrives at t=4.
    // car at 0 (speed 2) arrives alone at t=5, after the fleet.
    expect(carFleet(10, [6, 4, 0], [1, 3, 2])).toBe(2);
  });

  it('car starting at position 0 and target 1', () => {
    expect(carFleet(1, [0], [1])).toBe(1);
  });

  it('large input (10^5 cars) in O(n log n)', () => {
    const n = 100_000;
    const position = Array.from({ length: n }, (_, i) => (i * 7919) % n);
    expect(carFleet(n, position, new Array<number>(n).fill(1))).toBe(n);
    // speed n - p: the car nearest the target is slowest, so all merge.
    const speed = position.map((p) => n - p);
    expect(carFleet(2 * n, position, speed)).toBe(1);
  });
});
