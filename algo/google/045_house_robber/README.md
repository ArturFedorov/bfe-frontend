# 045. House Robber (LeetCode 198)

**Difficulty:** Medium
**Topics:** Array, Dynamic Programming

---

## Description

A row of houses is described by `nums`, where `nums[i]` is the amount of money
stashed in house `i`. You may take the money from any set of houses as long as
no two chosen houses are next to each other in the row (adjacent houses share an
alarm). Return the largest total you can collect.

## Examples

```ts
rob([1, 2, 3, 1]); // 4   (houses 0 and 2: 1 + 3)
rob([2, 7, 9, 3, 1]); // 12  (houses 0, 2 and 4: 2 + 9 + 1)
rob([2, 1, 1, 2]); // 4   (houses 0 and 3 — the gap may be longer than one)
```

## Constraints

- `1 <= nums.length <= 100` (tests go up to 10^5)
- `0 <= nums[i] <= 400`

## Target

O(n) time, O(1) extra space.

- **State:** `best(i)` = the most money obtainable from houses `0..i`.
- **Transition:** `best(i) = max(best(i - 1), best(i - 2) + nums[i])` — either
  skip house `i`, or rob it and fall back to the best answer two houses earlier.
- **Base case:** `best(-1) = best(-2) = 0` (no houses, no money).

The large-input test (10^5 houses) makes plain recursion without memoisation
explode exponentially (it branches like Fibonacci) and would also overflow the
call stack if recursed to depth n.

## Interviewer follow-up

- You used an array of size n — reduce it to two rolling variables (O(1) space).
- Return the actual indices of the robbed houses, not just the total
  (reconstruct the choice by walking the DP table backwards).
- **LC 213 — House Robber II:** the houses form a circle, so the first and last
  are adjacent.
