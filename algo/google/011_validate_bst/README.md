# 011. Validate Binary Search Tree (LeetCode 98)

**Difficulty:** Medium
**Topics:** Tree, Depth-First Search, Binary Search Tree

---

## Description

Given the root of a binary tree, decide whether it is a valid **binary search
tree**. A tree is a valid BST when, for every node:

- every value in its left subtree is **strictly less** than the node's value,
- every value in its right subtree is **strictly greater** than the node's value,
- both subtrees are themselves valid BSTs.

Duplicates are therefore never allowed. Note the rule is about the **whole**
subtree, not just the direct children: a node deep in the right subtree must
still be greater than every ancestor it sits to the right of. An empty tree is
a valid BST.

## Examples

```ts
isValidBST(buildTree([2, 1, 3]));                   // true
isValidBST(buildTree([5, 1, 4, null, null, 3, 6])); // false (4 < 5 in the right subtree)
isValidBST(buildTree([5, 4, 6, null, null, 3, 7])); // false (3 is a valid child of 6 but < 5)
isValidBST(buildTree([2, 2, 2]));                   // false (duplicates)
isValidBST(buildTree([2147483647]));                // true
```

## Constraints

- `0 <=` number of nodes `<= 10^4` per LeetCode (tests go up to `10^5`, including a `10^5`-deep skewed tree).
- `-2^31 <= node.val <= 2^31 - 1`

## Target

O(n) time, O(h) space: carry an open `(low, high)` interval down the tree, or do
an in-order traversal and check the sequence is strictly increasing. Do not use
`INT_MIN`/`INT_MAX` sentinels as the initial bounds — tests put values at both
`±2^31` limits. The large tests are `10^5`-deep skewed trees, so the traversal
must use an explicit stack (recursion overflows).

## Interviewer follow-up

- Do it with the in-order approach in O(1) extra space (Morris traversal).
- Return the size of the largest subtree that is a valid BST (LC 333).
- Two nodes of a BST were swapped by mistake — restore it without changing the structure (LC 99).
