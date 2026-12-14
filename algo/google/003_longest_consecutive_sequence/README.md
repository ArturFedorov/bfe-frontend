# 003. Longest Consecutive Sequence (LeetCode 128)

**Difficulty:** Medium
**Topics:** Array, Hash Set, Union-Find

---

## Description

Given an unsorted integer array `nums`, return the length of the longest run of
values `x, x+1, x+2, ..., x+k` that are all present in the array. The values
can appear anywhere and in any order; duplicates count once.

## Examples

```ts
longestConsecutive([100, 4, 200, 1, 3, 2]);          // 4  (1, 2, 3, 4)
longestConsecutive([0, 3, 7, 2, 5, 8, 4, 6, 0, 1]);  // 9  (0..8)
longestConsecutive([]);                              // 0
```

## Constraints

- `0 <= nums.length <= 10^5`
- `-10^9 <= nums[i] <= 10^9`

## Target

O(n) time, O(n) space with a hash set: only start counting from values `x`
where `x - 1` is absent. The large-input test (10^5 values forming one long
run, shuffled) fails O(n^2) approaches, including the set-based walk that
starts counting from every value. (Sorting is O(n log n) and will pass the
tests, but it does not meet the target.)

## Interviewer follow-up

- Why is the "only start at run beginnings" loop O(n) overall, despite the nested `while`?
- Return the sequence itself, not just its length.
- Solve it with union-find, or support values arriving as a stream.
