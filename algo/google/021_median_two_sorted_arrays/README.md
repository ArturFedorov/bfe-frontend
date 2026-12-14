# 021. Median of Two Sorted Arrays (LeetCode 4)

**Difficulty:** Hard
**Topics:** Array, Binary Search, Divide and Conquer

---

## Description

Given two arrays `a` (length `m`) and `b` (length `n`), each sorted in non-decreasing
order, return the median of all `m + n` values together. When the total count is
even, the median is the average of the two middle values. Do not merge the arrays:
the algorithm must run in **O(log(min(m, n)))** time.

## Examples

```ts
findMedianSortedArrays([1, 3], [2]); // 2
findMedianSortedArrays([1, 2], [3, 4]); // 2.5
findMedianSortedArrays([], [1]); // 1
```

## Constraints

- `0 <= m, n <= 10^5` in the tests (LeetCode: `<= 1000`), `m + n >= 1`.
- `-10^6 <= a[i], b[i] <= 10^6`
- Both arrays are sorted; values may repeat within and across arrays.

## Target

O(log(min(m, n))) time, O(1) space. Binary search a cut `i` in the shorter array and
set `j = ⌈(m+n)/2⌉ - i` in the longer one; the cut is right when
`a[i-1] <= b[j]` and `b[j-1] <= a[i]` (treat out-of-range sides as ∓∞). Both arrays
are wrapped in counting `Proxy`s: two 10^5-element arrays may be read at most
`4·⌈log2(m+1)⌉ + 8` times in total, and a 16-element array paired with a
100,001-element one at most `4·⌈log2(17)⌉ + 8` times, in either argument order. A
linear merge fails, and so does copying the arrays (`slice`, spread).

## Interviewer follow-up

- Generalise to the k-th smallest element of two sorted arrays.
- Why binary search on the shorter array? What goes wrong with `j` otherwise?
- Median of a stream, or of k sorted arrays (heap / binary search on value).
