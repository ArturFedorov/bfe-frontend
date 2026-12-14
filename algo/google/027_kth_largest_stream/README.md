# 027. Kth Largest Element in a Stream (LeetCode 703)

**Difficulty:** Easy
**Topics:** Design, Heap (Priority Queue), Binary Search Tree, Data Stream

---

## Description

Design a `KthLargest` class that watches a stream of integer scores and can
always report the `k`-th largest score seen so far (counting duplicates — the
`k`-th entry when all scores are sorted in descending order, not the `k`-th
distinct value).

- `constructor(k, nums)` — stores `k` and the initial scores `nums`.
- `add(val)` — appends `val` to the stream and returns the current `k`-th
  largest score.

## Examples

```ts
const kth = new KthLargest(3, [4, 5, 8, 2]);
kth.add(3); // 4   (scores 8 5 4 3 2)
kth.add(5); // 5   (8 5 5 4 3 2)
kth.add(10); // 5  (10 8 5 5 4 3 2)
kth.add(9); // 8   (10 9 8 5 5 ...)
kth.add(4); // 8

const dup = new KthLargest(4, [7, 7, 7, 7, 8, 3]);
dup.add(2); // 7
dup.add(10); // 7
dup.add(9); // 7
dup.add(9); // 8
```

## Constraints

- `0 <= nums.length <= 10^4` per LeetCode (tests go up to `10^5`).
- `1 <= k <= nums.length + 1`, so after any `add` there are at least `k` scores.
- `-10^4 <= nums[i], val <= 10^4` per LeetCode (tests use larger values).
- Up to `10^4` calls to `add` per LeetCode (tests go up to `10^5`).

## Target

O(n log k) to build, O(log k) per `add`, O(k) space: keep a **min-heap of
size `k`** holding the `k` largest scores; its root is the answer. The
large-input test (10^5 initial scores, `k = 5·10^4`, then 10^5 adds, under
1 s) defeats re-sorting the scores on every `add` and is uncomfortable for a
sorted array maintained with `splice`.

## Interviewer follow-up

- Support `remove(val)` as well — what breaks with a heap? (Lazy deletion, or two heaps / an order-statistics tree.)
- Values are bounded (e.g. `-10^4..10^4`): can you beat log k? (Counting buckets plus a running pointer.)
- Kth largest in a sliding window of the last `w` scores (LC 480-style two heaps with lazy deletion).
