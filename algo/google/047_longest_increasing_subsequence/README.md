# 047. Longest Increasing Subsequence (LeetCode 300)

**Difficulty:** Medium
**Topics:** Array, Dynamic Programming, Binary Search

---

## Description

Given an integer array `nums`, return the length of its longest **strictly
increasing** subsequence. A subsequence keeps the original order of the elements
it uses but may skip any number of elements in between.

## Examples

```ts
lengthOfLIS([10, 9, 2, 5, 3, 7, 101, 18]); // 4  (e.g. 2, 3, 7, 101)
lengthOfLIS([0, 1, 0, 3, 2, 3]); // 4  (0, 1, 2, 3)
lengthOfLIS([7, 7, 7, 7, 7, 7, 7]); // 1  (equal values do not count as increasing)
```

## Constraints

- `1 <= nums.length <= 2500` (tests go up to 10^5)
- `-10^4 <= nums[i] <= 10^4` (tests use values up to 10^5)

## Target

O(n log n) time, O(n) space — patience sorting.

- **State:** `tails[k]` = the smallest possible last value of a strictly
  increasing subsequence of length `k + 1` seen so far (`tails` is always
  strictly increasing).
- **Transition:** for each `x`, binary-search the first `tails[k] >= x`; replace
  it with `x`, or append `x` if every tail is smaller (the LIS grew by one).
- **Base case:** `tails` starts empty; the answer is `tails.length` at the end.

(The classic O(n²) DP — `dp[i] = 1 + max dp[j]` over `j < i` with
`nums[j] < nums[i]`, base `dp[i] = 1` — is the stepping stone.) The large-input
test (10^5 elements) makes the O(n²) DP time out.

## Interviewer follow-up

- Return one actual longest subsequence, not just its length (store, for each
  element, the index of its predecessor and the tail index per length; walk
  back from the last tail).
- **LC 673 — Number of LIS:** count how many longest increasing subsequences
  there are.
- **LC 354 — Russian Doll Envelopes:** 2-D version; why sort by width ascending
  and height descending?
