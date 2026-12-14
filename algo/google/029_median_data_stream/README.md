# 029. Find Median from Data Stream (LeetCode 295)

**Difficulty:** Hard
**Topics:** Design, Heap (Priority Queue), Two Pointers, Sorting, Data Stream

---

## Description

Design a `MedianFinder` that receives integers one at a time and can report the
median of everything received so far at any moment.

- `addNum(num)` — adds `num` to the data structure.
- `findMedian()` — returns the median of all numbers added so far. With an odd
  count it is the middle value of the sorted numbers; with an even count it is
  the mean of the two middle values (which may be a fraction like `2.5`).
  It is only called after at least one `addNum`.

## Examples

```ts
const mf = new MedianFinder();
mf.addNum(1);
mf.addNum(2);
mf.findMedian(); // 1.5
mf.addNum(3);
mf.findMedian(); // 2

const neg = new MedianFinder();
neg.addNum(-1);
neg.findMedian(); // -1
neg.addNum(-2);
neg.findMedian(); // -1.5
```

## Constraints

- `-10^5 <= num <= 10^5` per LeetCode (tests use a wider range).
- `findMedian` is only called on a non-empty structure.
- Up to `5·10^4` calls per LeetCode (tests go up to `4·10^5`).

## Target

O(log n) per `addNum`, O(1) per `findMedian`, O(n) space: a **max-heap** for
the lower half and a **min-heap** for the upper half, rebalanced so their sizes
differ by at most one. The large-input test (2·10^5 descending inserts, each
followed by `findMedian`, under 1 s) defeats sorting on every query and
inserting into a sorted array with `splice` (every insert lands at the front).

## Interviewer follow-up

- All numbers are in `[0, 100]`: how would you optimise? (Counting array, O(100) median.) What if 99% are in that range?
- Sliding-window median (LC 480): how do you remove an arbitrary element? (Lazy deletion with a hash map of pending removals.)
- Distributed / huge stream: approximate quantiles (t-digest, reservoir sampling).
