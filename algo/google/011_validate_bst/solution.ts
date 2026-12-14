import { TreeNode } from '../../meta/_shared/structures';

/** Returns true if the tree is a strict binary search tree. */
export function isValidBST(root: TreeNode | null): boolean {
  // Iterative in-order: values must come out strictly increasing.
  const stack: TreeNode[] = [];
  let node = root;
  let prev: number | null = null;

  while (node || stack.length > 0) {
    while (node) {
      stack.push(node);
      node = node.left;
    }
    const top = stack.pop() as TreeNode;
    if (prev !== null && top.val <= prev) return false;
    prev = top.val;
    node = top.right;
  }

  return true;
}
