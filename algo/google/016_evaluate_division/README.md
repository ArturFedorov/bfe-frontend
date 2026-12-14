# 016. Evaluate Division (LeetCode 399)

**Difficulty:** Medium
**Topics:** Graph, Union-Find, Depth-First Search, Breadth-First Search

---

## Description

You are given a list of equations `equations[i] = [A, B]` with matching
`values[i]`, each stating that `A / B = values[i]`. Variables are arbitrary
strings and every value is positive. The equations never contradict each other.

For each query `[C, D]` in `queries`, return the value of `C / D` implied by
the equations, or `-1` if it cannot be determined. A query is undeterminable
when either variable never appears in any equation (this includes `x / x` for
an unknown `x`), or when the two variables are not connected through any chain
of equations. Return the answers in query order.

## Examples

```ts
calcEquation(
  [['a', 'b'], ['b', 'c']],
  [2.0, 3.0],
  [['a', 'c'], ['b', 'a'], ['a', 'e'], ['a', 'a'], ['x', 'x']],
);
// [6, 0.5, -1, 1, -1]

calcEquation(
  [['a', 'b'], ['b', 'c'], ['bc', 'cd']],
  [1.5, 2.5, 5.0],
  [['a', 'c'], ['c', 'b'], ['bc', 'cd'], ['cd', 'bc']],
);
// [3.75, 0.4, 5, 0.2]
```

## Constraints

- `1 <= equations.length <= 20` per LeetCode (tests go up to `2 · 10^4`)
- `equations[i].length === 2`, variable names are non-empty lowercase strings (tests also use digits)
- `values.length === equations.length`, `0 < values[i] <= 20`
- `1 <= queries.length <= 20` per LeetCode (tests go up to `2 · 10^4`)
- The equations are consistent.

## Target

Weighted union-find: O((E + Q) · α(V)) time, O(V) space. Each variable stores
its ratio to its parent; `find` compresses paths while multiplying ratios, and
a query is `weight(C) / weight(D)` when both share a root. A per-query DFS/BFS
(O(Q · (V + E))) is the common first answer and is fine for LeetCode's limits,
but the large test — a 2 · 10^4-variable chain with 2 · 10^4 far-apart queries —
times it out. Answers are compared with `toBeCloseTo`.

## Interviewer follow-up

- Equations can be added online between queries (union-find handles it directly).
- Detect contradictory equations as they arrive.
- Precompute all-pairs answers (Floyd–Warshall) — when is that worth it?
