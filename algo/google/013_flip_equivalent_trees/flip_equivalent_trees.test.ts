import { flipEquiv } from './flip_equivalent_trees';
import { buildTree, TreeNode } from '../../meta/_shared/structures';

const mirror = (root: TreeNode | null): TreeNode | null => {
  // Iterative deep copy with every node flipped.
  if (!root) return null;
  const copy = new TreeNode(root.val);
  const stack: Array<[TreeNode, TreeNode]> = [[root, copy]];
  while (stack.length > 0) {
    const [src, dst] = stack.pop() as [TreeNode, TreeNode];
    if (src.left) {
      dst.right = new TreeNode(src.left.val);
      stack.push([src.left, dst.right]);
    }
    if (src.right) {
      dst.left = new TreeNode(src.right.val);
      stack.push([src.right, dst.left]);
    }
  }
  return copy;
};

describe('flipEquiv', () => {
  it('accepts the LeetCode example (flips at several nodes)', () => {
    expect(
      flipEquiv(
        buildTree([1, 2, 3, 4, 5, 6, null, null, null, 7, 8]),
        buildTree([1, 3, 2, null, 6, 4, 5, null, null, null, null, 8, 7]),
      ),
    ).toBe(true);
  });

  it('handles empty trees', () => {
    expect(flipEquiv(null, null)).toBe(true);
    expect(flipEquiv(null, buildTree([1]))).toBe(false);
    expect(flipEquiv(buildTree([1]), null)).toBe(false);
  });

  it('accepts a single flip that moves a child to the other side', () => {
    expect(flipEquiv(buildTree([0, null, 1]), buildTree([0, 1]))).toBe(true);
  });

  it('accepts identical trees (zero flips)', () => {
    const values = [1, 2, 3, 4, 5, 6, 7];
    expect(flipEquiv(buildTree(values), buildTree(values))).toBe(true);
  });

  it('rejects different root values', () => {
    expect(flipEquiv(buildTree([1, 2, 3]), buildTree([2, 1, 3]))).toBe(false);
  });

  it('rejects different child sets', () => {
    expect(flipEquiv(buildTree([1, 2, 3]), buildTree([1, 2, 4]))).toBe(false);
  });

  it('rejects a node moved to a different parent', () => {
    // 4 is under 2 in the first tree, under 3 in the second.
    expect(
      flipEquiv(buildTree([1, 2, 3, 4]), buildTree([1, 2, 3, null, null, 4])),
    ).toBe(false);
  });

  it('rejects trees that differ only deep down', () => {
    expect(
      flipEquiv(
        buildTree([1, 2, 3, 4, 5, 6, 7]),
        buildTree([1, 3, 2, 7, 6, 5, 8]),
      ),
    ).toBe(false);
  });

  it('rejects different sizes', () => {
    expect(flipEquiv(buildTree([1, 2, 3]), buildTree([1, 2, 3, 4]))).toBe(
      false,
    );
  });

  it('accepts a full tree against its mirror', () => {
    const values = Array.from({ length: 63 }, (_, i) => i);
    const t = buildTree(values);
    expect(flipEquiv(t, mirror(t))).toBe(true);
  });

  it('handles a 10^5-deep zig-zag tree against its mirror without recursion', () => {
    const n = 100_000;
    let root: TreeNode | null = null;
    for (let v = n - 1; v >= 0; v--) {
      root = v % 2 === 0 ? new TreeNode(v, root) : new TreeNode(v, null, root);
    }
    const flipped = mirror(root);
    expect(flipEquiv(root, flipped)).toBe(true);

    // Change the deepest value in the copy.
    let tail = flipped as TreeNode;
    while (tail.left || tail.right)
      tail = (tail.left ?? tail.right) as TreeNode;
    tail.val = -1;
    expect(flipEquiv(root, flipped)).toBe(false);
  });
});
