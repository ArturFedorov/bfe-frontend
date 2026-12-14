import { lowestCommonAncestor } from './lca_bst';
import { buildTree, findNode, TreeNode } from '../../meta/_shared/structures';

const node = (root: TreeNode | null, val: number): TreeNode => {
  const found = findNode(root, val);
  if (!found) throw new Error(`No node ${val}`);
  return found;
};

describe('lowestCommonAncestor', () => {
  const root = buildTree([6, 2, 8, 0, 4, 7, 9, null, null, 3, 5]) as TreeNode;
  const lca = (a: number, b: number): TreeNode =>
    lowestCommonAncestor(root, node(root, a), node(root, b));

  it('splits at the root', () => {
    expect(lca(2, 8)).toBe(root);
  });

  it('returns p when p is an ancestor of q', () => {
    expect(lca(2, 4)).toBe(node(root, 2));
  });

  it('returns q when q is an ancestor of p (argument order does not matter)', () => {
    expect(lca(4, 2)).toBe(node(root, 2));
    expect(lca(5, 6)).toBe(root);
  });

  it('finds a deeper split point', () => {
    expect(lca(3, 5)).toBe(node(root, 4));
    expect(lca(0, 5)).toBe(node(root, 2));
    expect(lca(7, 9)).toBe(node(root, 8));
  });

  it('handles nodes in opposite subtrees at different depths', () => {
    expect(lca(3, 9)).toBe(root);
    expect(lca(0, 7)).toBe(root);
  });

  it('returns the node itself when p === q', () => {
    expect(lca(3, 3)).toBe(node(root, 3));
  });

  it('handles a two-node tree', () => {
    const small = buildTree([2, 1]) as TreeNode;
    expect(lowestCommonAncestor(small, node(small, 2), node(small, 1))).toBe(
      small,
    );
  });

  it('handles negative and large values', () => {
    const t = buildTree([0, -1e9, 1e9, null, -5, 5]) as TreeNode;
    expect(lowestCommonAncestor(t, node(t, -5), node(t, -1e9))).toBe(
      node(t, -1e9),
    );
    expect(lowestCommonAncestor(t, node(t, -5), node(t, 5))).toBe(t);
  });

  it('answers many queries on a 10^5-deep skewed BST without recursion', () => {
    const n = 100_000;
    // Right-skewed: 0 -> 1 -> ... -> n-1; keep a direct handle on every node.
    const nodes: TreeNode[] = [];
    let next: TreeNode | null = null;
    for (let v = n - 1; v >= 0; v--) {
      next = new TreeNode(v, null, next);
      nodes[v] = next;
    }
    const top = nodes[0];

    expect(lowestCommonAncestor(top, nodes[n - 1], nodes[n - 2])).toBe(
      nodes[n - 2],
    );
    // Shallow LCA queries must be O(h) of the answer, not O(n) per query.
    for (let i = 0; i < 2000; i++) {
      expect(lowestCommonAncestor(top, nodes[i], nodes[n - 1 - i])).toBe(
        nodes[i],
      );
    }
  });
});
