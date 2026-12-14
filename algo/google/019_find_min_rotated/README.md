# 019. Find Minimum in Rotated Sorted Array (LeetCode 153)

**Difficulty:** Medium
**Topics:** Array, Binary Search

---

## Description

An array of **distinct** integers was sorted in ascending order and then rotated
some number of times (possibly zero, possibly a full turn). Rotating once moves the
last element to the front: `[a0, a1, …, a(n-1)]` becomes `[a(n-1), a0, …, a(n-2)]`.
Given the rotated array `nums`, return its smallest element. The algorithm must run
in **O(log n)** time.

## Examples

```ts
findMin([3, 4, 5, 1, 2]); // 1
findMin([4, 5, 6, 7, 0, 1, 2]); // 0
findMin([11, 13, 15, 17]); // 11  (rotated a full turn, i.e. not rotated)
```

## Constraints

- `1 <= nums.length <= 10^5` in the tests (LeetCode: `<= 5000`).
- `-2^31 <= nums[i] <= 2^31 - 1` in the tests (LeetCode: `-5000..5000`).
- All values are distinct; `nums` is a rotation of an ascending array.

## Target

O(log n) time, O(1) space. Compare `nums[mid]` with `nums[hi]`: if it is larger, the
drop (and the minimum) lies strictly right of `mid`; otherwise the minimum is at
`mid` or to its left. The tests wrap a 10^5-element array in a `Proxy` that counts
element reads and allow at most `2·log2(n) + 5` of them across several rotation
offsets, so a linear scan fails.

## Interviewer follow-up

- Duplicates allowed (LC 154): why does the worst case degrade to O(n), and what do
  you do when `nums[mid] === nums[hi]`?
- Return the rotation count (index of the minimum) instead of the value.
- Search for a target in the rotated array (LC 33) in one binary search.
