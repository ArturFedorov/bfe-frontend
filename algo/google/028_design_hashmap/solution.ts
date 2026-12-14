/** Integer-to-integer hash map built without Map, Set or object dictionaries. */
export class MyHashMap {
  // Separate chaining: each bucket is a flat [key, value, key, value, ...] array.
  private buckets: number[][] = Array.from({ length: 16 }, () => []);
  private size = 0;

  /** Inserts `key -> value`, overwriting any existing value. */
  put(key: number, value: number): void {
    const bucket = this.bucketFor(key);
    for (let i = 0; i < bucket.length; i += 2) {
      if (bucket[i] === key) {
        bucket[i + 1] = value;
        return;
      }
    }
    bucket.push(key, value);
    this.size++;
    if (this.size > this.buckets.length * 0.75) this.resize();
  }

  /** Returns the value for `key`, or -1 if absent. */
  get(key: number): number {
    const bucket = this.bucketFor(key);
    for (let i = 0; i < bucket.length; i += 2) {
      if (bucket[i] === key) return bucket[i + 1];
    }
    return -1;
  }

  /** Removes `key` if present. */
  remove(key: number): void {
    const bucket = this.bucketFor(key);
    for (let i = 0; i < bucket.length; i += 2) {
      if (bucket[i] === key) {
        // Swap the last pair into the hole, then drop it.
        bucket[i] = bucket[bucket.length - 2];
        bucket[i + 1] = bucket[bucket.length - 1];
        bucket.length -= 2;
        this.size--;
        return;
      }
    }
  }

  private hash(key: number, capacity: number): number {
    // Multiplicative hashing scrambles keys that share a residue mod capacity.
    return (Math.imul(key, 0x9e3779b1) >>> 0) % capacity;
  }

  private bucketFor(key: number): number[] {
    return this.buckets[this.hash(key, this.buckets.length)];
  }

  private resize(): void {
    const old = this.buckets;
    const capacity = old.length * 2;
    this.buckets = Array.from({ length: capacity }, () => []);
    for (const bucket of old) {
      for (let i = 0; i < bucket.length; i += 2) {
        this.buckets[this.hash(bucket[i], capacity)].push(
          bucket[i],
          bucket[i + 1],
        );
      }
    }
  }
}
