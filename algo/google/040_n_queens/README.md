# 040. N-Queens (LeetCode 51)

**Difficulty:** Hard
**Topics:** Array, Backtracking

---

## Description

Place `n` chess queens on an `n x n` board so that no two of them share a row, a column or
a diagonal. Return every distinct placement. Each placement is a list of `n` strings, one
per row, where `'Q'` marks a queen and `'.'` an empty square. Placements may be returned in
any order.

## Examples

```ts
solveNQueens(4);
// [
//   ['.Q..', '...Q', 'Q...', '..Q.'],
//   ['..Q.', 'Q...', '...Q', '.Q..'],
// ]

solveNQueens(1); // [['Q']]
solveNQueens(2); // []
```

## Constraints

- `1 <= n <= 9`

## Target

Row-by-row backtracking with O(1) conflict checks (sets or boolean arrays for columns,
`row - col` diagonals and `row + col` anti-diagonals). Time O(n!) in the worst case,
O(n) extra space besides the output. Tests check all solution counts for n = 1..9
(352 for n = 9), which a version that rescans the whole board for each candidate square
still passes but noticeably slower.

## Interviewer follow-up

- **LC 52 — N-Queens II:** return only the count; use bitmasks for columns and diagonals.
- How would you exploit the board's left-right symmetry to halve the work?
- Find just one solution for large `n` (e.g. 1000) — constructive formula or
  min-conflicts local search instead of backtracking.
