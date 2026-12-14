import { canJump } from './jump_game';

describe('canJump', () => {
  it('[2,3,1,1,4] -> true', () => {
    expect(canJump([2, 3, 1, 1, 4])).toBe(true);
  });

  it('[3,2,1,0,4] -> false', () => {
    expect(canJump([3, 2, 1, 0, 4])).toBe(false);
  });

  it('single element is always reachable', () => {
    expect(canJump([0])).toBe(true);
    expect(canJump([5])).toBe(true);
  });

  it('stuck at the start', () => {
    expect(canJump([0, 1])).toBe(false);
    expect(canJump([0, 0, 0])).toBe(false);
  });

  it('zero at the last index does not block', () => {
    expect(canJump([1, 0])).toBe(true);
    expect(canJump([2, 0, 0])).toBe(true);
  });

  it('jumps over a zero', () => {
    expect(canJump([2, 0, 1])).toBe(true);
    expect(canJump([1, 0, 1])).toBe(false);
  });

  it('needs a shorter-than-maximum jump', () => {
    // Jumping 3 from index 0 lands on a 0; jumping 1 lands on a 4.
    expect(canJump([3, 4, 0, 0, 0, 1])).toBe(true);
  });

  it('a big jump early covers later zeros', () => {
    expect(canJump([5, 0, 0, 0, 0, 0])).toBe(true);
    expect(canJump([4, 0, 0, 0, 0, 0])).toBe(false);
  });

  it('all ones reach the end', () => {
    expect(canJump(new Array<number>(1000).fill(1))).toBe(true);
  });

  it('large input: 10^5 elements with large jumps, reachable', () => {
    const n = 100_000;
    const nums = new Array<number>(n).fill(100_000);
    nums[0] = 1;
    expect(canJump(nums)).toBe(true);
    const ones = new Array<number>(n).fill(1);
    expect(canJump(ones)).toBe(true);
  });

  it('large input: 10^5 elements, unreachable last index', () => {
    // Index i can jump exactly to n - 2 at most; index n - 2 is 0.
    const n = 100_000;
    const nums = Array.from({ length: n }, (_, i) => n - 2 - i);
    nums[n - 1] = 0;
    expect(canJump(nums)).toBe(false);
  });
});
