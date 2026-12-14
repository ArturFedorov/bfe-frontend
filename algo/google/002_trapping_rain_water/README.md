# 002. Trapping Rain Water (LeetCode 42)

**Difficulty:** Hard
**Topics:** Array, Two Pointers, Monotonic Stack, Dynamic Programming

---

## Description

You are given `height`, an elevation map of bars of width `1`. After it rains,
water collects in the dips between taller bars. Return the total number of
unit squares of water held.

Water above bar `i` rises to `min(tallest bar on its left, tallest bar on its
right)`, minus the bar's own height (never negative). Water spills off both
ends of the map.

## Examples

```ts
trap([0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1]); // 6
trap([4, 2, 0, 3, 2, 5]);                   // 9
trap([3, 2, 1]);                            // 0
```

## Constraints

- `1 <= height.length <= 2 * 10^4` (tests go up to 10^5)
- `0 <= height[i] <= 10^5`

## Target

O(n) time, O(1) extra space (two pointers). The large-input test (10^5 bars)
fails the O(n^2) approach that rescans left/right maxima for every bar.

## Interviewer follow-up

- Explain why moving the pointer with the smaller max is safe.
- Solve it with a monotonic stack (computes water layer by layer).
- Trapping Rain Water II (LC 407): a 2-D height map — use a min-heap from the border.
