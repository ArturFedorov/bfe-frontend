# 028. Design HashMap (LeetCode 706)

**Difficulty:** Easy
**Topics:** Design, Hash Table, Hash Function, Linked List, Array

---

## Description

Build a hash map from integer keys to integer values **without** using any
built-in hash table: no `Map`, `Set`, `WeakMap`, and no plain object used as a
dictionary (`{}` / `Object.create(null)` keyed by the input). Plain arrays are
fine.

- `put(key, value)` — inserts the pair, or overwrites the value if `key` is
  already present.
- `get(key)` — returns the value stored for `key`, or `-1` if there is none.
- `remove(key)` — deletes `key` and its value if present; otherwise does
  nothing.

The test suite reads your source file and fails if it finds `new Map` or
`new Set`; the rest of the rule is on your honour.

## Examples

```ts
const map = new MyHashMap();
map.put(1, 1);
map.put(2, 2);
map.get(1); // 1
map.get(3); // -1 (absent)
map.put(2, 1); // overwrite
map.get(2); // 1
map.remove(2);
map.get(2); // -1
```

## Constraints

- `0 <= key, value <= 10^6`
- Up to `10^4` calls per LeetCode (tests go up to `2·10^5`).

## Target

O(1) average per operation, O(n + B) space for `n` stored keys and `B`
buckets: an array of buckets (separate chaining with small arrays or linked
lists), indexed by `key mod B`, ideally growing `B` when the load factor gets
high. A `10^6 + 1` direct-address array passes but is not what the
interviewer wants. The large-input test (2·10^5 mixed operations including
keys that all collide modulo common bucket counts, under 1 s) defeats a single
flat list scanned on every call.

## Interviewer follow-up

- Keys are arbitrary strings or objects — how do you hash them, and how do you handle equality?
- Open addressing vs separate chaining: how does `remove` work with linear probing? (Tombstones / backward-shift deletion.)
- When and how do you resize, and what is the amortized cost?
