import { TreeNode } from '../../_shared/structures';

/** Values of all nodes exactly k edges from target (any order). */
export function distanceK(
  root: TreeNode | null,
  target: TreeNode,
  k: number,
): number[] {
  const parent = new Map<TreeNode, TreeNode | null>();
  const stack: [TreeNode | null, TreeNode | null][] = [[root, null]];

  while (stack.length > 0) {
    const [node, p] = stack.pop()!;
    if (!node) continue;
    parent.set(node, p);
    stack.push([node.left, node], [node.right, node]);
  }

  const visited = new Set<TreeNode>([target]);
  const queue: [TreeNode, number][] = [[target, 0]];
  const result: number[] = [];

  for (let i = 0; i < queue.length; i++) {
    const [node, dist] = queue[i];

    if (dist === k) {
      result.push(node.val);
      continue;
    }

    for (const nb of [node.left, node.right, parent.get(node) ?? null]) {
      if (nb && !visited.has(nb)) {
        visited.add(nb);
        queue.push([nb, dist + 1]);
      }
    }
  }

  return result;
}
