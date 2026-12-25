import { TreeNode } from '../../_shared/structures';

/** Sum of all numbers formed by root-to-leaf digit paths. */
export function sumNumbers(root: TreeNode | null): number {
  function dfs(node: TreeNode | null, curr: number): number {
    if (!node) return 0;

    curr = curr * 10 + node.val;

    if (!node.left && !node.right) return curr;
    return dfs(node.left!, curr) + dfs(node.right!, curr);
  }

  return dfs(root, 0);
}
