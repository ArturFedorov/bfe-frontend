# 026. Minimum Cost to Hire K Workers (LeetCode 857)

**Difficulty:** Hard
**Topics:** Array, Greedy, Sorting, Heap (Priority Queue)

---

## Description

There are `n` workers; worker `i` has a quality `quality[i]` and a minimum wage
expectation `wage[i]`. You must hire exactly `k` of them and pay each one so that:

1. pay is proportional to quality across the hired group (same pay per unit of
   quality for everyone), and
2. every hired worker gets at least their minimum wage.

Return the smallest total payroll. Answers within `10^-5` of the true value pass.

## Examples

```ts
mincostToHireWorkers([10, 20, 5], [70, 50, 30], 2); // 105  (pay 70 and 35)
mincostToHireWorkers([3, 1, 10, 10, 1], [4, 8, 2, 2, 7], 3); // 30.66667
```

## Constraints

- `1 <= k <= n <= 10^4`
- `1 <= quality[i], wage[i] <= 10^4`

## Target

O(n log n) time, O(n) space. The group's rate is the highest `wage/quality` ratio
among its members. Sort workers by ratio; sweep upward, pushing qualities into a
max-heap and evicting the largest whenever it holds more than `k`. With the current
worker as the rate setter, the cost is `sumQuality × ratio`. The large test
(n = 10^4, k = 500) defeats the O(n² log n) "try each worker as the rate setter and
sort the rest" brute force, which takes over 10 s there. Results are compared with
`toBeCloseTo`.

## Interviewer follow-up

- Why is it safe to take the current worker's ratio even if its own quality was just
  evicted from the heap?
- Return which workers to hire.
- How do you avoid floating-point error? (Compare ratios with cross-multiplication;
  compute `sumQ * wage[i] / quality[i]` last.)
