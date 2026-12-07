import { TreeNode } from '../_shared/structures';

/** Values of all nodes exactly k edges from target (any order). */
export function distanceK(
  root: TreeNode | null,
  target: TreeNode,
  k: number,
): number[] {
  const parent = new Map<TreeNode, TreeNode | null>();
  const stack: [TreeNode | null, TreeNode | null][] = [[root, null]];

  while (stack.length > 0) {
    const [node, par] = stack.pop()!;
    if (!node) continue;
    parent.set(node, par);
    stack.push([node.left, node], [node.right, node]);
  }

  const visited = new Set<TreeNode>([target]);
  let level: TreeNode[] = [target];

  for (let d = 0; d < k && level.length; d++) {
    const next: TreeNode[] = [];
    for (const node of level) {
      for (const nb of [node.left, node.right, parent.get(node) ?? null]) {
        if (nb && !visited.has(nb)) {
          visited.add(nb);
          next.push(nb);
        }
      }
    }

    level = next;
  }

  return level.map((n) => n.val);
}
