# 020. Split Array Largest Sum (LeetCode 410)

**Difficulty:** Hard
**Topics:** Array, Binary Search, Greedy, Dynamic Programming, Prefix Sum

---

## Description

Given an array of non-negative integers `nums` and an integer `k`, cut `nums` into
exactly `k` non-empty **contiguous** pieces. Each piece has a sum; the cost of a split
is the largest of those sums. Return the smallest cost any split can achieve.

## Examples

```ts
splitArray([7, 2, 5, 10, 8], 2); // 18  ([7,2,5] | [10,8])
splitArray([1, 2, 3, 4, 5], 2); // 9   ([1,2,3] | [4,5])
splitArray([1, 4, 4], 3); // 4   ([1] | [4] | [4])
```

## Constraints

- `1 <= nums.length <= 10^5` in the tests (LeetCode: `<= 1000`).
- `0 <= nums[i] <= 10^6`
- `1 <= k <= min(50, nums.length)` on LeetCode; the tests use `k` up to `1000`.

## Target

O(n · log(sum)) time, O(1) space: binary search the answer between `max(nums)` and
`sum(nums)`, and for a candidate cap greedily count how many pieces are needed. The
large test (n = 10^5, k up to 1000) is far out of reach for the O(n²·k) DP.

## Interviewer follow-up

- Prove the greedy check is correct: why does packing each piece as full as possible
  never use more pieces than necessary?
- Write the DP version and compare; when would you prefer it?
- Same pattern on other problems: Capacity to Ship Packages (LC 1011), Koko Eating
  Bananas (LC 875).
