# 044. Unique Paths (LeetCode 62)

**Difficulty:** Medium
**Topics:** Math, Dynamic Programming, Combinatorics

---

## Description

A robot stands in the top-left cell of an `m x n` grid and wants to reach the
bottom-right cell. At each step it may move exactly one cell **down** or one cell
**right**. Return the number of distinct paths it can take.

## Examples

```ts
uniquePaths(3, 7); // 28
uniquePaths(3, 2); // 3  (right-down-down, down-right-down, down-down-right)
uniquePaths(1, 1); // 1  (already there)
```

## Constraints

- `1 <= m, n <= 100` (tests also use one side up to 10^5 when the other is tiny)
- The answer is guaranteed to be below `2^53` (`Number.MAX_SAFE_INTEGER`), so it is exact
  as a JS `number`. LeetCode keeps it below `2 * 10^9`; tests go up to ~7.6 * 10^15.

## Target

O(m · n) time and O(min(m, n)) space with a rolling 1-D DP row
(`row[j] += row[j - 1]`), or O(min(m, n)) time with the binomial coefficient
`C(m + n - 2, m - 1)`. The large tests (`29 x 29`, answer 7,648,690,600,760,440) fail plain
recursion, which makes one call per path. If you use the formula, keep every intermediate
value below `2^53` (or use `BigInt`): computing `result * k / i` naively overflows the safe
range before dividing and produces a wrong answer.

## Interviewer follow-up

- **LC 63 — Unique Paths II:** some cells are blocked.
- **LC 64 — Minimum Path Sum:** cells have costs; minimise the total.
- Return the answer modulo `10^9 + 7` for `m, n` up to `10^5` (factorials + modular
  inverses).
