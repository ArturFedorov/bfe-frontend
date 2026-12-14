# 017. Redundant Connection (LeetCode 684)

**Difficulty:** Medium
**Topics:** Graph, Union-Find, Depth-First Search

---

## Description

A tree on `n` nodes labelled `1..n` (connected, no cycles) had **one extra
undirected edge** added between two distinct nodes that were not already
directly connected. You receive the resulting `n` edges as `edges[i] = [a, b]`.

Return an edge whose removal turns the graph back into a tree on all `n` nodes.
The extra edge closes exactly one cycle, and any edge on that cycle would work;
return the one that appears **last** in `edges`. Return it exactly as given
(same orientation).

## Examples

```ts
findRedundantConnection([[1, 2], [1, 3], [2, 3]]);
// [2, 3]

findRedundantConnection([[1, 2], [2, 3], [3, 4], [1, 4], [1, 5]]);
// [1, 4]  (cycle 1-2-3-4; [1, 4] is its last edge in the input)
```

## Constraints

- `n === edges.length`, `3 <= n <= 1000` per LeetCode (tests go up to `10^5`)
- `edges[i].length === 2`, `1 <= a < b <= n`
- No repeated edges; the graph is connected.

## Target

O(n · α(n)) time, O(n) space: union-find with path compression and union by
rank/size, scanning edges in order; the first edge whose endpoints are already
in the same set is the answer (it is the last edge of the cycle in input order).
The large test has `10^5` nodes whose only cycle sits near the front of a long
chain, which defeats "remove edges from the back and check connectivity"
(O(n²)) and DFS-per-edge cycle checks; `find` must also be iterative or rank-balanced so a
long chain does not overflow the stack.

## Interviewer follow-up

- The graph is **directed** (a rooted tree plus one extra edge) — LC 685, where a node may now have two parents.
- Return **all** edges on the cycle.
- Edges stream in and you must flag each redundant one as it arrives.
