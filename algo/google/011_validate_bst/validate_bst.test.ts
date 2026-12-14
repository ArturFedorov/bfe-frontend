import { isValidBST } from './validate_bst';
import { buildTree, TreeNode } from '../../meta/_shared/structures';

const MAX = 2 ** 31 - 1;
const MIN = -(2 ** 31);

describe('isValidBST', () => {
  it('accepts a simple valid BST', () => {
    expect(isValidBST(buildTree([2, 1, 3]))).toBe(true);
  });

  it('rejects a direct-child violation', () => {
    expect(isValidBST(buildTree([5, 1, 4, null, null, 3, 6]))).toBe(false);
  });

  it('rejects a deeper violation where each parent-child pair looks fine', () => {
    // 3 is a fine left child of 6 but sits in 5's right subtree.
    expect(isValidBST(buildTree([5, 4, 6, null, null, 3, 7]))).toBe(false);
    // Mirror: 6 is a fine right child of 4 but sits in 5's left subtree.
    expect(isValidBST(buildTree([5, 4, 7, 3, 6]))).toBe(false);
  });

  it('rejects duplicates on either side', () => {
    expect(isValidBST(buildTree([2, 2, 2]))).toBe(false);
    expect(isValidBST(buildTree([1, 1]))).toBe(false);
    expect(isValidBST(buildTree([1, null, 1]))).toBe(false);
  });

  it('accepts an empty tree and a single node', () => {
    expect(isValidBST(null)).toBe(true);
    expect(isValidBST(buildTree([0]))).toBe(true);
  });

  it('handles values at the 32-bit limits', () => {
    expect(isValidBST(buildTree([MAX]))).toBe(true);
    expect(isValidBST(buildTree([MIN]))).toBe(true);
    expect(isValidBST(buildTree([MIN, null, MAX]))).toBe(true);
    expect(isValidBST(buildTree([MAX, MIN]))).toBe(true);
    expect(isValidBST(buildTree([MAX, null, MAX]))).toBe(false);
    expect(isValidBST(buildTree([MIN, MIN]))).toBe(false);
    expect(isValidBST(buildTree([0, MIN, MAX, null, MIN]))).toBe(false);
  });

  it('accepts a larger balanced BST with negatives', () => {
    expect(
      isValidBST(buildTree([0, -8, 8, -12, -4, 4, 12, -14, -10, -6, -2])),
    ).toBe(true);
  });

  it('rejects a violation deep in a larger tree', () => {
    // -1 sits in 0's right subtree (under 4 -> 2).
    expect(
      isValidBST(
        buildTree([
          0,
          -8,
          8,
          -12,
          -4,
          4,
          12,
          null,
          null,
          null,
          null,
          2,
          null,
          null,
          null,
          -1,
        ]),
      ),
    ).toBe(false);
  });

  it('handles a 10^5-deep right-skewed BST without recursion', () => {
    const n = 100_000;
    let root: TreeNode | null = null;
    for (let v = n - 1; v >= 0; v--) root = new TreeNode(v, null, root);
    expect(isValidBST(root)).toBe(true);

    // Break the last node: it must exceed all its ancestors.
    let tail = root as TreeNode;
    while (tail.right) tail = tail.right;
    tail.val = 5;
    expect(isValidBST(root)).toBe(false);
  });

  it('handles a 10^5-deep left-skewed BST without recursion', () => {
    const n = 100_000;
    let root: TreeNode | null = null;
    for (let v = 0; v < n; v++) root = new TreeNode(v, root);
    expect(isValidBST(root)).toBe(true);

    let tail = root as TreeNode;
    while (tail.left) tail = tail.left;
    tail.val = n;
    expect(isValidBST(root)).toBe(false);
  });
});
