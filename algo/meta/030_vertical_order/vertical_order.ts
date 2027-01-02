import { TreeNode } from '../../_shared/structures';

/** Returns node values grouped by column (left to right), each column in BFS order. */
export function verticalOrder(root: TreeNode | null): number[][] {
  if (!root) return [];

  const columns = new Map<number, number[]>();
  const queue: Array<[TreeNode, number]> = [[root, 0]];

  let minCol = 0;
  let maxCol = 0;

  for (let head = 0; head < queue.length; head++) {
    const [node, col] = queue[head];

    if (!columns.has(col)) columns.set(col, []);
    columns.get(col)!.push(node.val);

    minCol = Math.min(minCol, col);
    maxCol = Math.max(maxCol, col);

    if (node.left) queue.push([node.left, col - 1]);
    if (node.right) queue.push([node.right, col + 1]);
  }

  const result: number[][] = [];
  for (let col = minCol; col <= maxCol; col++) {
    result.push(columns.get(col)!);
  }

  return result;
}
