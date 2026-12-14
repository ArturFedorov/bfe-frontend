# 031. Snapshot Array (LeetCode 1146)

**Difficulty:** Medium
**Topics:** Design, Array, Hash Table, Binary Search

---

## Description

Design a `SnapshotArray`: an array of integers that can be versioned.

- `constructor(length)` — creates an array of `length` slots, all `0`.
- `set(index, val)` — writes `val` into slot `index` of the live array.
- `snap()` — takes a snapshot of the current contents and returns its id.
  Ids start at `0` and increase by one with each call; the returned id is the
  number of earlier `snap()` calls.
- `get(index, snapId)` — returns the value slot `index` held at the moment
  snapshot `snapId` was taken. `snapId` is always an id that `snap()` has
  already returned.

Writes after a snapshot never change what that snapshot reports.

## Examples

```ts
const arr = new SnapshotArray(3); // [0, 0, 0]
arr.set(0, 5);
arr.snap(); // 0
arr.set(0, 6);
arr.get(0, 0); // 5 (snapshot 0 saw 5; the later 6 does not count)

const b = new SnapshotArray(2);
b.snap(); // 0
b.snap(); // 1
b.set(1, 4);
b.get(1, 1); // 0
b.snap(); // 2
b.get(1, 2); // 4
b.get(1, 0); // 0
```

## Constraints

- `1 <= length <= 5·10^4`
- `0 <= index < length`, `0 <= val <= 10^9`
- `0 <= snapId <` number of `snap()` calls so far.
- Up to `5·10^4` calls to `set`, `snap` and `get` per LeetCode (tests go up
  to `1.5·10^5`).

## Target

O(1) `set` and `snap`, O(log S) `get`, O(length + number of sets) space: keep
a **history per index** of `(snapId, value)` pairs, overwriting the last pair
when it has the current snapId, and answer `get` with a **binary search** for
the last pair whose snapId is `<= snapId`. The large-input test (length
`5·10^4`, `5·10^4` snaps interleaved with sets and gets, under 1 s) defeats
copying the whole array on every `snap` (2.5·10^9 copied slots).

## Interviewer follow-up

- Memory is tight and most snapshots change nothing: what does your structure cost per idle `snap()`? (Nothing — that is the point.)
- Support `diff(snapA, snapB)` returning the indices that changed.
- Persistent data structures: how would a persistent segment tree / path copying solve this, and what does it cost per write?
