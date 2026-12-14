# 022. Hand of Straights (LeetCode 846)

**Difficulty:** Medium
**Topics:** Array, Hash Table, Greedy, Sorting

---

## Description

You hold a hand of cards, each showing an integer. Decide whether the cards can be
split into groups of exactly `groupSize` cards where each group is a run of
consecutive values (for example `5, 6, 7`). Every card must be used exactly once.
Return `true` if such a split exists.

## Examples

```ts
isNStraightHand([1, 2, 3, 6, 2, 3, 4, 7, 8], 3); // true  ([1,2,3], [2,3,4], [6,7,8])
isNStraightHand([1, 2, 3, 4, 5], 4); // false (5 cards can't form groups of 4)
isNStraightHand([1, 1, 2, 2, 3, 3], 3); // true  ([1,2,3] twice)
```

## Constraints

- `1 <= hand.length <= 10^4` on LeetCode; tests go up to `10^5`.
- `0 <= hand[i] <= 10^9`
- `1 <= groupSize <= hand.length`

## Target

O(n log n) time, O(n) space. The smallest remaining card must start a group, so
count the cards, walk the distinct values in order, and when value `v` still has `c`
copies, take `c` from each of `v … v + groupSize - 1`. The large test (10^5 cards)
fails a repeated find-and-remove (`indexOf` + `splice`) approach, which is O(n²).

## Interviewer follow-up

- Return the groups themselves, not just a boolean.
- Do it in O(n) after counting, without sorting all distinct values (start runs only
  from values whose predecessor is absent).
- Same problem as LC 1296 (Divide Array in Sets of K Consecutive Numbers).
