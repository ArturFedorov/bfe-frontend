# 012. Lowest Common Ancestor of a Binary Search Tree (LeetCode 235)

**Difficulty:** Medium
**Topics:** Tree, Binary Search Tree, Depth-First Search

---

## Description

You are given the root of a binary **search** tree with unique values, and two
nodes `p` and `q` that are both in the tree. Return their **lowest common
ancestor**: the deepest node that has both `p` and `q` in its subtree. A node
counts as being in its own subtree, so if `p` is an ancestor of `q`, the answer
is `p` itself.

Return the node object from the tree (not a copy, not its value). Use the BST
ordering — you should not need to search both subtrees.

## Examples

```ts
const root = buildTree([6, 2, 8, 0, 4, 7, 9, null, null, 3, 5]);
const at = (v: number) => findNode(root, v)!;

lowestCommonAncestor(root!, at(2), at(8)).val; // 6  (split at the root)
lowestCommonAncestor(root!, at(2), at(4)).val; // 2  (p is an ancestor of q)
lowestCommonAncestor(root!, at(3), at(5)).val; // 4
```

## Constraints

- `2 <=` number of nodes `<= 10^5`
- `-10^9 <= node.val <= 10^9`, all values unique
- `p !== q`, and both are in the tree (tests also call it with `p === q`)

## Target

O(h) time, O(1) space: walk down from the root; if both values are smaller go
left, if both are larger go right, otherwise the current node is the split point.
The large tests use a `10^5`-deep skewed BST, so a recursive walk overflows the
stack, and the general binary-tree LCA (which visits every node) is also checked
by repeated queries.

## Interviewer follow-up

- Same question for a general binary tree, no ordering (LC 236).
- What if `p` or `q` might not be in the tree? (Verify both are found.)
- LCA of many nodes / LCA queries answered many times on a static tree (binary lifting, Euler tour + RMQ).
