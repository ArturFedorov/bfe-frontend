# 004. Product of Array Except Self (LeetCode 238)

**Difficulty:** Medium
**Topics:** Array, Prefix Product

---

## Description

Given an integer array `nums`, return an array `answer` where `answer[i]` is the
product of every element of `nums` **except** `nums[i]`.

You may **not** use the division operator, and the algorithm must run in linear
time. Every prefix and suffix product is guaranteed to fit in a 32-bit integer.

## Examples

```ts
productExceptSelf([1, 2, 3, 4]);        // [24, 12, 8, 6]
productExceptSelf([-1, 1, 0, -3, 3]);   // [0, 0, 9, 0, 0]
```

## Constraints

- `2 <= nums.length <= 10^5`
- `-30 <= nums[i] <= 30`
- Every prefix/suffix product fits in a 32-bit signed integer.
- No division.

## Target

O(n) time, O(1) extra space besides the output array (fill it with prefix
products left-to-right, then multiply in suffix products right-to-left). The
large-input test (10^5 elements) fails the O(n^2) "multiply everything else for
each index" approach. Division is banned by the problem statement (not
detectable by tests — don't use it; it also breaks on zeros).

## Interviewer follow-up

- Why does the division approach fail, and how many zeros make every answer `0`?
- Do it with O(1) extra space (output array does not count).
- What if products could overflow? (Use `bigint`, or track counts of zeros/signs and log-sums.)
