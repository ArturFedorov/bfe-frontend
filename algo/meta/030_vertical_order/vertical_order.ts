import { TreeNode } from '../../_shared/structures';

/** Returns node values grouped by column (left to right), each column in BFS order. */
export function verticalOrder(root: TreeNode | null): number[][] {
  if (!root) return [];

  const cols = new Map<number, number[]>();
  let min = 0;
  let max = 0;

  const queue: [TreeNode, number][] = [[root, 0]];

  for (let i = 0; i < queue.length; i++) {
    const [node, col] = queue[i];

    if (!cols.has(col)) cols.set(col, []);
    cols.get(col)!.push(node.val);

    min = Math.min(min, col);
    max = Math.max(max, col);

    if (node.left) queue.push([node.left, col - 1]);
    if (node.right) queue.push([node.right, col + 1]);
  }

  const res: number[][] = [];

  for (let c = min; c <= max; c++) {
    res.push(cols.get(c)!);
  }

  return res;
}
