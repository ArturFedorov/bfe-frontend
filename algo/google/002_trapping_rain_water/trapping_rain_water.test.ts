import { trap } from './trapping_rain_water';

describe('trap', () => {
  it('[0,1,0,2,1,0,1,3,2,1,2,1] -> 6', () => {
    expect(trap([0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1])).toBe(6);
  });

  it('[4,2,0,3,2,5] -> 9', () => {
    expect(trap([4, 2, 0, 3, 2, 5])).toBe(9);
  });

  it('strictly decreasing / increasing holds nothing', () => {
    expect(trap([3, 2, 1])).toBe(0);
    expect(trap([1, 2, 3, 4])).toBe(0);
  });

  it('one or two bars hold nothing', () => {
    expect(trap([5])).toBe(0);
    expect(trap([5, 5])).toBe(0);
  });

  it('flat and all-zero maps hold nothing', () => {
    expect(trap([2, 2, 2, 2])).toBe(0);
    expect(trap([0, 0, 0])).toBe(0);
  });

  it('simple bowl bounded by the shorter wall', () => {
    expect(trap([3, 0, 0, 5])).toBe(6);
    expect(trap([5, 0, 0, 3])).toBe(6);
  });

  it('peak in the middle (mountain) holds nothing', () => {
    expect(trap([1, 2, 3, 2, 1])).toBe(0);
  });

  it('multiple pools of different depths', () => {
    expect(trap([5, 1, 5, 0, 3, 0, 5])).toBe(4 + 5 + 2 + 5);
  });

  it('inner bars higher than one wall', () => {
    expect(trap([2, 0, 4, 0, 2])).toBe(4);
  });

  it('large input (10^5) in linear time', () => {
    const n = 100_000;
    const h = new Array<number>(n).fill(0);
    h[0] = 10_000;
    h[n - 1] = 10_000;
    expect(trap(h)).toBe(10_000 * (n - 2));

    const saw = Array.from({ length: n }, (_, i) => (i % 2 === 0 ? 3 : 1));
    expect(trap(saw)).toBe(2 * ((n - 2) / 2));
  });
});
