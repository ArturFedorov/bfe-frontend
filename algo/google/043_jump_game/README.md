# 043. Jump Game (LeetCode 55)

**Difficulty:** Medium
**Topics:** Array, Greedy, Dynamic Programming

---

## Description

You start at index `0` of an array of non-negative integers `nums`. The value `nums[i]`
is the **maximum** number of positions you may jump forward from index `i` (any jump of
length `1..nums[i]` is allowed). Return `true` if the last index can be reached, and
`false` otherwise.

## Examples

```ts
canJump([2, 3, 1, 1, 4]); // true  (0 -> 1 -> 4)
canJump([3, 2, 1, 0, 4]); // false (every path lands on index 3, whose value is 0)
canJump([0]);             // true  (already at the last index)
```

## Constraints

- `1 <= nums.length <= 10^4` (tests go up to 10^5)
- `0 <= nums[i] <= 10^5`

## Target

O(n) time, O(1) space: scan left to right keeping the farthest reachable index and fail
as soon as the current index is beyond it. The large-input tests (10^5 elements with
large jump values) fail the O(n^2) DP that marks every index reachable from each index.

## Interviewer follow-up

- **LC 45 — Jump Game II:** minimum number of jumps to reach the end (greedy BFS by
  layers, O(n)).
- **LC 1306 — Jump Game III:** jumps of exactly `nums[i]` left or right; can you reach a
  zero?
- Return one actual sequence of indices that reaches the end.
