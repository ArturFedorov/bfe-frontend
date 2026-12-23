import { TreeNode } from '../../meta/_shared/structures';

/** Returns true if the tree is a strict binary search tree. */
export function isValidBST(root: TreeNode | null): boolean {
  if (root === null) return true;

  const stack: Array<[TreeNode, number, number]> = [
    [root, -Infinity, Infinity],
  ];

  while (stack.length > 0) {
    const [node, low, high] = stack.pop()!;

    if (node.val <= low || node.val >= high) return false;

    if (node.left) stack.push([node.left, low, node.val]);
    if (node.right) stack.push([node.right, node.val, high]);
  }

  return true;
}
