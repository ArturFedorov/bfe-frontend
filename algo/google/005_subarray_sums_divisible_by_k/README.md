# 005. Subarray Sums Divisible by K (LeetCode 974)

**Difficulty:** Medium
**Topics:** Array, Hash Map, Prefix Sum, Modular Arithmetic

---

## Description

Given an integer array `nums` and a positive integer `k`, return how many
**contiguous, non-empty** subarrays have a sum that is divisible by `k`
(remainder `0`). Elements may be negative, so be careful: in JavaScript
`-1 % 5` is `-1`, not `4`.

## Examples

```ts
subarraysDivByK([4, 5, 0, -2, -3, 1], 5); // 7
subarraysDivByK([5], 9);                  // 0
subarraysDivByK([-1, 2, 9], 2);           // 2  ([2] and [-1,2,9])
```

## Constraints

- `1 <= nums.length <= 3 * 10^4` (tests go up to 10^5)
- `-10^4 <= nums[i] <= 10^4`
- `2 <= k <= 10^4`

## Target

O(n) time, O(k) space: two prefix sums with the same remainder mod `k` bound a
subarray whose sum is divisible by `k`. The large-input test (10^5 elements)
fails the O(n^2) all-pairs approach.

## Interviewer follow-up

- How do you normalise a negative remainder? (`((x % k) + k) % k`)
- Continuous Subarray Sum (LC 523): does a subarray of length >= 2 with sum a multiple of `k` exist?
- Return the longest such subarray instead of the count.
