# 049. Longest Increasing Path in a Matrix (LeetCode 329)

**Difficulty:** Hard
**Topics:** Array, Dynamic Programming, Depth-First Search, Topological Sort, Memoization, Matrix

---

## Description

Given an `m x n` grid of integers `matrix`, find the longest path through cells
in which every step moves to a horizontally or vertically adjacent cell holding
a **strictly larger** value. Diagonal moves and moves off the grid (no
wrap-around) are not allowed. Return the number of cells on the longest such
path; a single cell is a path of length 1.

## Examples

```ts
longestIncreasingPath([
  [9, 9, 4],
  [6, 6, 8],
  [2, 1, 1],
]); // 4  (1 -> 2 -> 6 -> 9)

longestIncreasingPath([
  [3, 4, 5],
  [3, 2, 6],
  [2, 2, 1],
]); // 4  (3 -> 4 -> 5 -> 6)

longestIncreasingPath([[1]]); // 1
```

## Constraints

- `1 <= m, n <= 200`
- `0 <= matrix[i][j] <= 2^31 - 1`

## Target

O(m · n) time and space.

- **State:** `len(r, c)` = length of the longest increasing path that starts at
  cell `(r, c)`.
- **Transition:** `len(r, c) = 1 + max len(nr, nc)` over neighbours with
  `matrix[nr][nc] > matrix[r][c]` (the "strictly larger" relation makes the
  graph a DAG, so there are no cycles to worry about).
- **Base case:** a cell with no larger neighbour (a local maximum) has
  `len = 1`.

Compute it either with memoised DFS or iteratively with Kahn's topological sort
(peel local minima layer by layer; the number of layers is the answer). The
large-input test is a 200 x 200 "snake" whose single increasing path visits all
40 000 cells: un-memoised DFS is far too slow, and a recursive DFS reaches depth
40 000, which is close to the JS call-stack limit (engine-dependent), so prefer
the iterative BFS (or an explicit stack).

## Interviewer follow-up

- Return the path itself (the sequence of values or coordinates), not just its
  length.
- Rewrite the memoised DFS so it cannot overflow the stack (explicit stack or
  topological BFS) — why is recursion depth a real risk here?
- What changes if equal neighbours are allowed (non-decreasing paths)? Why does
  the DAG argument break?
