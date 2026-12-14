import { readFileSync } from 'fs';
import { MyHashMap } from './design_hashmap';

// Same specifier as the import above, so the source check reads the file under test.
const MODULE_PATH = './design_hashmap';

describe('MyHashMap', () => {
  it('runs the README example', () => {
    const map = new MyHashMap();
    map.put(1, 1);
    map.put(2, 2);
    expect(map.get(1)).toBe(1);
    expect(map.get(3)).toBe(-1);
    map.put(2, 1);
    expect(map.get(2)).toBe(1);
    map.remove(2);
    expect(map.get(2)).toBe(-1);
  });

  it('returns -1 on an empty map', () => {
    const map = new MyHashMap();
    expect(map.get(0)).toBe(-1);
    expect(map.get(1_000_000)).toBe(-1);
  });

  it('stores key 0 and value 0', () => {
    const map = new MyHashMap();
    map.put(0, 0);
    expect(map.get(0)).toBe(0);
    map.put(5, 0);
    expect(map.get(5)).toBe(0);
  });

  it('handles the boundary key and value 10^6', () => {
    const map = new MyHashMap();
    map.put(1_000_000, 1_000_000);
    expect(map.get(1_000_000)).toBe(1_000_000);
    expect(map.get(999_999)).toBe(-1);
  });

  it('ignores removing an absent key', () => {
    const map = new MyHashMap();
    map.put(3, 30);
    map.remove(4);
    map.remove(3);
    map.remove(3);
    expect(map.get(3)).toBe(-1);
    expect(map.get(4)).toBe(-1);
  });

  it('can re-insert a key after removing it', () => {
    const map = new MyHashMap();
    map.put(7, 70);
    map.remove(7);
    map.put(7, 71);
    expect(map.get(7)).toBe(71);
  });

  it('keeps colliding keys apart', () => {
    const map = new MyHashMap();
    const keys = [0, 16, 32, 1000, 2000, 10_000, 100_000, 1_000_000];
    keys.forEach((k, i) => map.put(k, i + 1));
    keys.forEach((k, i) => expect(map.get(k)).toBe(i + 1));
    map.remove(1000);
    expect(map.get(1000)).toBe(-1);
    expect(map.get(2000)).toBe(5);
    expect(map.get(0)).toBe(1);
  });

  it('matches a reference model on pseudo-random operations', () => {
    const map = new MyHashMap();
    const model: number[] = new Array(500).fill(-1);
    let seed = 11;
    const next = () => {
      seed = (seed * 16807) % 2147483647; // Park-Miller: exact in doubles
      return seed;
    };
    for (let i = 0; i < 5000; i++) {
      const key = next() % 500;
      const op = next() % 3;
      if (op === 0) {
        const value = next() % 1000;
        map.put(key, value);
        model[key] = value;
      } else if (op === 1) {
        map.remove(key);
        model[key] = -1;
      } else {
        expect(map.get(key)).toBe(model[key]);
      }
    }
  });

  it('does not use the built-in Map or Set', () => {
    const source = readFileSync(require.resolve(MODULE_PATH), 'utf8');
    expect(source).not.toMatch(/new\s+(Weak)?(Map|Set)\b/);
  });

  it('runs 2·10^5 operations, including heavy collisions, quickly', () => {
    const n = 100_000;
    const map = new MyHashMap();
    const start = performance.now();
    // Keys 0, 8, 16, ... collide modulo any power-of-two bucket count up to 8.
    for (let i = 0; i < n; i++) map.put((i * 8) % 1_000_001, i);
    let ok = true;
    for (let i = 0; i < n; i += 2) map.remove((i * 8) % 1_000_001);
    for (let i = 0; i < n; i++) {
      const expected = i % 2 === 0 ? -1 : i;
      if (map.get((i * 8) % 1_000_001) !== expected) ok = false;
    }
    expect(ok).toBe(true);
    expect(performance.now() - start).toBeLessThan(1000);
  });
});
