# 032. Detect Squares (LeetCode 2013)

**Difficulty:** Medium
**Topics:** Design, Hash Table, Array, Counting

---

## Description

Design a `DetectSquares` structure over points on a 2D integer grid.

- `add(point)` — stores `point = [x, y]`. The same point may be added many
  times; every copy counts as a separate point.
- `count(point)` — given a query point `[qx, qy]` (which is **not** added),
  returns the number of ways to pick three stored points that, together with
  the query point, form an **axis-aligned square of positive area**. Copies of
  the same coordinates are distinct choices, so the answer multiplies their
  counts.

## Examples

```ts
const ds = new DetectSquares();
ds.add([3, 10]);
ds.add([11, 2]);
ds.add([3, 2]);
ds.count([11, 10]); // 1  (square with corners (3,10) (11,2) (3,2) (11,10))
ds.count([14, 8]); // 0
ds.add([11, 2]); // duplicate
ds.count([11, 10]); // 2  (either copy of (11,2) can be used)

const z = new DetectSquares();
z.add([5, 5]);
z.count([5, 5]); // 0  (zero-area squares do not count)
```

## Constraints

- `point.length == 2`, `0 <= x, y <= 1000`
- Up to `3000` calls to `add` and `count` in total per LeetCode (tests go up
  to `~10^4`).

## Target

O(1) `add`, O(P) `count` where P is the number of **distinct** stored points
(or O(points sharing the query's x) with a per-column index), O(P) space:
count copies per coordinate in a hash map; for a query, treat every stored
point `(x, y)` with `|x - qx| == |y - qy| > 0` as the diagonal corner and add
`cnt(x, y) · cnt(x, qy) · cnt(qx, y)`. The large-input test (a 45×45 grid
added twice, then 2000 queries, under 1 s) defeats enumerating pairs or
triples of stored points per query.

## Interviewer follow-up

- Count all axis-aligned squares among a static set of points (no query point).
- Allow rotated (non-axis-aligned) squares: what changes? (Two points fix the other two; O(n²) pairs.)
- Rectangles instead of squares (LC 939 Minimum Area Rectangle style).
