# 038. Combination Sum (LeetCode 39)

**Difficulty:** Medium
**Topics:** Array, Backtracking

---

## Description

Given an array of **distinct** positive integers `candidates` and a positive integer
`target`, return every unique combination of candidates whose values add up to `target`.
Each candidate may be used any number of times. Two combinations are the same if they use
the same values with the same multiplicities, regardless of order. The combinations, and
the numbers inside each combination, may be returned in any order.

## Examples

```ts
combinationSum([2, 3, 6, 7], 7);  // [[2, 2, 3], [7]]
combinationSum([2, 3, 5], 8);     // [[2, 2, 2, 2], [2, 3, 3], [3, 5]]
combinationSum([2], 1);           // []
```

## Constraints

- `1 <= candidates.length <= 30`
- `2 <= candidates[i] <= 40`
- All values in `candidates` are distinct.
- `1 <= target <= 40`
- LeetCode guarantees fewer than 150 combinations for its inputs; one test goes beyond
  that (`[1..10]`, target 20 -> 530 combinations).

## Target

Backtracking that picks candidates in non-decreasing index order (so each multiset is
generated once), sorted candidates to stop a branch as soon as the next value exceeds the
remaining target. Time is proportional to the number of explored partial combinations;
O(target / min(candidates)) recursion depth.

## Interviewer follow-up

- **LC 40 — Combination Sum II:** each candidate used at most once and the input may
  contain duplicates; skip equal siblings to avoid duplicate combinations.
- **LC 377 — Combination Sum IV:** only count the ordered sequences (DP).
- Just count the combinations without listing them (unbounded knapsack DP).
