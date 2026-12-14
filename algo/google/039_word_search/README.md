# 039. Word Search (LeetCode 79)

**Difficulty:** Medium
**Topics:** Array, String, Backtracking, Depth-First Search, Matrix

---

## Description

Given an `m x n` grid of characters `board` and a string `word`, return `true` if `word`
can be traced on the grid. Tracing starts at any cell and moves one step at a time to a
horizontally or vertically adjacent cell, reading one character per cell; no cell may be
used twice in the same trace.

The function must leave `board` exactly as it was given (if you mark visited cells in
place, restore them before returning).

## Examples

```ts
const board = [
  ['A', 'B', 'C', 'E'],
  ['S', 'F', 'C', 'S'],
  ['A', 'D', 'E', 'E'],
];
exist(board, 'ABCCED'); // true
exist(board, 'SEE');    // true
exist(board, 'ABCB');   // false (would reuse the 'B')
```

## Constraints

- `1 <= m, n <= 6`
- `1 <= word.length <= 15`
- `board` and `word` contain only upper- and lowercase English letters.

## Target

Backtracking DFS from every cell: O(m · n · 3^L) time in the worst case (L =
`word.length`; each step has at most 3 unvisited neighbours), O(L) extra space for the
recursion (O(1) besides that if you mark cells in place). Tests check that the board is
unchanged after every call.

## Interviewer follow-up

- Search pruning: bail out early if the board does not contain enough of each letter in
  `word`, and start from whichever end of `word` has the rarer letter.
- **LC 212 — Word Search II:** many words at once (trie + DFS).
- Why must the visited mark be undone on backtrack rather than kept for the whole search?
