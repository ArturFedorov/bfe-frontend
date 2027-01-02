import { TreeNode } from '../../_shared/structures';

/** Values of all nodes exactly k edges from target (any order). */
export function distanceK(
  root: TreeNode | null,
  target: TreeNode,
  k: number,
): number[] {
  if (!root) return [];

  const parent = new Map<TreeNode, TreeNode | null>([[root, null]]);
  const stack: TreeNode[] = [root];
  while (stack.length > 0) {
    const node = stack.pop()!;
    for (const child of [node.left, node.right]) {
      if (child) {
        parent.set(child, node);
        stack.push(child);
      }
    }
  }

  const seen = new Set<TreeNode>([target]);
  let level: TreeNode[] = [target];

  for (let dist = 0; dist < k && level.length > 0; dist++) {
    const next: TreeNode[] = [];
    for (const node of level) {
      for (const nb of [node.left, parent.get(node) ?? null, node.right]) {
        if (nb && !seen.has(nb)) {
          seen.add(nb);
          next.push(nb);
        }
      }
    }
    level = next;
  }

  return level.map((node) => node.val);
}
