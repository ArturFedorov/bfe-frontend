# 023. Car Fleet (LeetCode 853)

**Difficulty:** Medium
**Topics:** Array, Stack, Monotonic Stack, Sorting

---

## Description

`n` cars drive along a single-lane road toward a destination at mile `target`. Car
`i` starts at mile `position[i]` (all distinct) and drives at `speed[i]` miles per
hour. A car can never pass the car in front of it: when it catches up, it slows down
and the two continue together at the slower speed. Cars driving together form a
**fleet**; a single car is also a fleet. A car that catches a fleet exactly at the
target still joins it. Return how many fleets reach the target.

## Examples

```ts
carFleet(12, [10, 8, 0, 5, 3], [2, 4, 1, 1, 3]); // 3
carFleet(10, [3], [3]); // 1
carFleet(100, [0, 2, 4], [4, 2, 1]); // 1
```

## Constraints

- `1 <= n <= 10^5`
- `0 < target <= 10^6` (tests go up to `2 * 10^5`)
- `0 <= position[i] < target`, all positions distinct
- `0 < speed[i] <= 10^6`

## Target

O(n log n) time, O(n) space. Sort cars by position, closest to the target first,
and compute each car's solo arrival time. A car forms a new fleet only if it would
arrive strictly later than the fleet ahead of it; otherwise it merges. Keep a stack
(or just the last fleet's time). The large test uses 10^5 cars.

## Interviewer follow-up

- Return the time each car actually arrives (LC 1776 Car Fleet II: collision times).
- Positions may already be sorted: solve it in O(n) without sorting.
- How would you avoid floating-point issues when comparing arrival times?
  (Compare `(target - p1) * s2` with `(target - p2) * s1`.)
