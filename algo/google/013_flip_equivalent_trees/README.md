# 013. Flip Equivalent Binary Trees (LeetCode 951)

**Difficulty:** Medium
**Topics:** Tree, Depth-First Search

---

## Description

A **flip** on a binary tree picks any node and swaps its left and right child
subtrees. Two trees are **flip equivalent** if some sequence of flips (possibly
none) turns the first tree into the second.

Given the roots `a` and `b` of two binary trees, return whether they are flip
equivalent. Within each tree all values are distinct. Two empty trees are flip
equivalent; an empty and a non-empty tree are not.

## Examples

```ts
flipEquiv(
  buildTree([1, 2, 3, 4, 5, 6, null, null, null, 7, 8]),
  buildTree([1, 3, 2, null, 6, 4, 5, null, null, null, null, 8, 7]),
); // true (flip at 1, 3 and 5)

flipEquiv(null, null);               // true
flipEquiv(null, buildTree([1]));     // false
flipEquiv(buildTree([0, null, 1]), buildTree([0, 1])); // true
```

## Constraints

- Each tree has `0..100` nodes per LeetCode (tests go up to `10^5`, including `10^5`-deep trees).
- `0 <= node.val <= 99` per LeetCode (tests use larger values); values are unique within each tree.

## Target

O(n) time, O(h) space: at each pair of nodes the values must match, then
either the children line up directly or crossed. Because values are unique,
comparing the left children's values decides which pairing to check, so each
node is visited once. The large test pairs a `10^5`-deep tree with its mirror,
so the comparison must use an explicit stack (recursion overflows).

## Interviewer follow-up

- Return the list of nodes that must be flipped, or `null` if impossible (cf. LC 971).
- What if values may repeat? (Must try both pairings; canonicalise subtrees by hashing / sorted serialization.)
- Check whether two trees are flip equivalent *up to values* (shape only).
