# 010. Reverse Nodes in k-Group (LeetCode 25)

**Difficulty:** Hard
**Topics:** Linked List, Two Pointers

---

## Description

Given the head of a singly linked list and a positive integer `k`, reverse the
nodes of the list `k` at a time and return the new head. Walk the list in
consecutive blocks of exactly `k` nodes; each full block has its node order
reversed. If fewer than `k` nodes remain at the end, that tail is left exactly
as it is.

Rearrange the **nodes themselves** (relink `next` pointers); do not just swap
the `val` fields. Use only O(1) extra memory.

## Examples

```ts
listToArray(reverseKGroup(buildList([1, 2, 3, 4, 5]), 2)); // [2, 1, 4, 3, 5]
listToArray(reverseKGroup(buildList([1, 2, 3, 4, 5]), 3)); // [3, 2, 1, 4, 5]
listToArray(reverseKGroup(buildList([1, 2, 3]), 1));       // [1, 2, 3]
listToArray(reverseKGroup(buildList([1, 2]), 3));          // [1, 2]  (no full block)
```

## Constraints

- The list has `n` nodes, `1 <= k <= n <= 5000` per LeetCode (tests go up to `10^5` nodes and also pass `k > n` and an empty list).
- `0 <= node.val <= 1000`

## Target

O(n) time, O(1) extra space: iterative, with a dummy head and a pointer to the
tail of the previous block. The large test uses a `10^5`-node list (with `k = 2`
and `k = n`), which overflows the call stack for the common recursive solution
and is too slow for anything that re-scans from the head per block. Tests also
check that the original node objects are reused (no copying of values).

## Interviewer follow-up

- Reverse the leftover tail too, even if it has fewer than `k` nodes.
- Reverse groups counted from the **end** of the list (the incomplete group is at the head).
- Reverse only every other `k`-group (reverse, skip, reverse, ...).
