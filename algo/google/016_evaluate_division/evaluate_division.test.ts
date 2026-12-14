import { calcEquation } from './evaluate_division';

const expectClose = (actual: number[], expected: number[]): void => {
  expect(actual).toHaveLength(expected.length);
  actual.forEach((value, i) => expect(value).toBeCloseTo(expected[i], 5));
};

describe('calcEquation', () => {
  it('chains two equations and handles unknown variables', () => {
    expectClose(
      calcEquation(
        [
          ['a', 'b'],
          ['b', 'c'],
        ],
        [2.0, 3.0],
        [
          ['a', 'c'],
          ['b', 'a'],
          ['a', 'e'],
          ['a', 'a'],
          ['x', 'x'],
        ],
      ),
      [6, 0.5, -1, 1, -1],
    );
  });

  it('handles multi-letter variable names', () => {
    expectClose(
      calcEquation(
        [
          ['a', 'b'],
          ['b', 'c'],
          ['bc', 'cd'],
        ],
        [1.5, 2.5, 5.0],
        [
          ['a', 'c'],
          ['c', 'b'],
          ['bc', 'cd'],
          ['cd', 'bc'],
        ],
      ),
      [3.75, 0.4, 5, 0.2],
    );
  });

  it('answers the reverse of a single equation', () => {
    expectClose(
      calcEquation(
        [['a', 'b']],
        [0.5],
        [
          ['a', 'b'],
          ['b', 'a'],
          ['a', 'c'],
          ['x', 'y'],
        ],
      ),
      [0.5, 2, -1, -1],
    );
  });

  it('returns -1 across disconnected components', () => {
    expectClose(
      calcEquation(
        [
          ['a', 'b'],
          ['c', 'd'],
        ],
        [2, 3],
        [
          ['a', 'd'],
          ['c', 'b'],
          ['c', 'd'],
          ['d', 'd'],
        ],
      ),
      [-1, -1, 3, 1],
    );
  });

  it('joins two components through a later equation', () => {
    expectClose(
      calcEquation(
        [
          ['a', 'b'],
          ['c', 'd'],
          ['b', 'c'],
        ],
        [2, 3, 5],
        [
          ['a', 'd'],
          ['d', 'a'],
        ],
      ),
      [30, 1 / 30],
    );
  });

  it('accepts redundant (consistent) equations', () => {
    expectClose(
      calcEquation(
        [
          ['a', 'b'],
          ['b', 'c'],
          ['a', 'c'],
        ],
        [2, 4, 8],
        [
          ['c', 'a'],
          ['b', 'c'],
        ],
      ),
      [0.125, 4],
    );
  });

  it('handles an equation of a variable with itself', () => {
    expectClose(
      calcEquation(
        [['a', 'a']],
        [1],
        [
          ['a', 'a'],
          ['a', 'b'],
        ],
      ),
      [1, -1],
    );
  });

  it('works on a star where all variables relate through a hub', () => {
    expectClose(
      calcEquation(
        [
          ['x1', 'hub'],
          ['hub', 'x2'],
          ['x3', 'hub'],
        ],
        [3, 4, 0.5],
        [
          ['x1', 'x2'],
          ['x1', 'x3'],
          ['x2', 'x3'],
        ],
      ),
      [12, 6, 0.5],
    );
  });

  it('answers 2·10^4 far-apart queries on a 2·10^4-variable chain', () => {
    const n = 20_000;
    const equations: string[][] = [];
    const values: number[] = [];
    // w[i] = x_i / x_0, kept within [1, 2] by alternating 0.5 and 2.
    const w: number[] = [1];
    for (let i = 0; i + 1 < n; i++) {
      const v = i % 2 === 0 ? 0.5 : 2;
      equations.push([`x${i}`, `x${i + 1}`]);
      values.push(v);
      w.push(w[i] / v);
    }

    const queries: string[][] = [];
    const expected: number[] = [];
    for (let i = 0; i < n; i++) {
      const a = i % 100;
      const b = n - 1 - (i % 97);
      queries.push(i % 2 === 0 ? [`x${a}`, `x${b}`] : [`x${b}`, `x${a}`]);
      expected.push(i % 2 === 0 ? w[a] / w[b] : w[b] / w[a]);
    }
    queries.push(['x0', 'missing']);
    expected.push(-1);

    expectClose(calcEquation(equations, values, queries), expected);
  });
});
