# 001. First Missing Positive (LeetCode 41)

**Difficulty:** Hard
**Topics:** Array, Hash Table, In-place Index Placement

---

## Description

Given an unsorted integer array `nums`, return the smallest positive integer
(`1, 2, 3, ...`) that does **not** appear in it. Values may be negative, zero,
duplicated, or far larger than the array length.

You must run in linear time and use only constant extra memory. The input array
may be reordered/overwritten in place.

## Examples

```ts
firstMissingPositive([1, 2, 0]);         // 3
firstMissingPositive([3, 4, -1, 1]);     // 2
firstMissingPositive([7, 8, 9, 11, 12]); // 1
```

## Constraints

- `1 <= nums.length <= 10^5`
- `-2^31 <= nums[i] <= 2^31 - 1`

## Target

O(n) time, O(1) extra space. Key observation: the answer is always in
`1..n+1`, so each value `v` in that range can be swapped into slot `v - 1`.
The large-input test (10^5 elements) fails the O(n^2) "try 1, 2, 3, ... and
scan the array each time" approach. (Extra space is not enforced by the tests
— hold yourself to O(1).)

## Interviewer follow-up

- Why does the answer always lie in `1..n+1`?
- Do it without swaps by marking presence with the sign of `nums[v - 1]`.
- What if you are not allowed to modify the input?
