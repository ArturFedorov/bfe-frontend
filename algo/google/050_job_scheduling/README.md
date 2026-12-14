# 050. Maximum Profit in Job Scheduling (LeetCode 1235)

**Difficulty:** Hard
**Topics:** Array, Binary Search, Dynamic Programming, Sorting

---

## Description

There are `n` jobs. Job `i` runs from `startTime[i]` to `endTime[i]` and pays
`profit[i]`. Choose a set of jobs in which no two overlap in time and return the
largest total profit possible. A job that ends at time `X` does **not** overlap
a job that starts at time `X`, so the two can both be taken.

## Examples

```ts
jobScheduling([1, 2, 3, 3], [3, 4, 5, 6], [50, 10, 40, 70]); // 120  (jobs 0 and 3)
jobScheduling([1, 2, 3, 4, 6], [3, 5, 10, 6, 9], [20, 20, 100, 70, 60]); // 150  (jobs 0, 3, 4)
jobScheduling([1, 1, 1], [2, 3, 4], [5, 6, 4]); // 6
```

## Constraints

- `1 <= startTime.length == endTime.length == profit.length <= 5 * 10^4`
  (tests go up to 10^5)
- `1 <= startTime[i] < endTime[i] <= 10^9`
- `1 <= profit[i] <= 10^4`

## Target

O(n log n) time, O(n) space — sort by end time, then DP with binary search.

- **State:** `dp[i]` = best profit using only the first `i` jobs in end-time
  order.
- **Transition:** `dp[i] = max(dp[i - 1], profit of job i + dp[k])`, where `k`
  is the number of jobs whose end time is `<=` job `i`'s start time (found by
  binary search over the sorted end times).
- **Base case:** `dp[0] = 0`.

The large-input test (10^5 shuffled jobs) defeats the exponential take/skip
recursion and the O(n²) DP that scans all earlier jobs for the last compatible
one.

## Interviewer follow-up

- Return which jobs to take, not just the profit (record whether job `i` was
  taken and jump back to `k`).
- Every job pays the same — what simpler greedy solves it then (LC 435 / activity
  selection)?
- Can you do it with a min-heap of `(end, bestProfit)` sorted by start time
  instead of binary search?
