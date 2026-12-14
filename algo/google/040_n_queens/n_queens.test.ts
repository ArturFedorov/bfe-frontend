import { solveNQueens } from './n_queens';

const normalize = (boards: string[][]): string[] =>
  boards.map((b) => b.join('|')).sort();

/** Checks shape and that no two queens attack each other. */
const isValidBoard = (board: string[], n: number): boolean => {
  if (board.length !== n) return false;
  const queens: [number, number][] = [];
  for (let r = 0; r < n; r++) {
    if (board[r].length !== n || !/^[.Q]+$/.test(board[r])) return false;
    const cols = [...board[r]].flatMap((ch, c) => (ch === 'Q' ? [c] : []));
    if (cols.length !== 1) return false;
    queens.push([r, cols[0]]);
  }
  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      const [r1, c1] = queens[i];
      const [r2, c2] = queens[j];
      if (c1 === c2 || Math.abs(r1 - r2) === Math.abs(c1 - c2)) return false;
    }
  }
  return true;
};

describe('solveNQueens', () => {
  it('n = 4 has the two README solutions', () => {
    expect(normalize(solveNQueens(4))).toEqual(
      normalize([
        ['.Q..', '...Q', 'Q...', '..Q.'],
        ['..Q.', 'Q...', '...Q', '.Q..'],
      ]),
    );
  });

  it('n = 1 has a single queen', () => {
    expect(solveNQueens(1)).toEqual([['Q']]);
  });

  it('n = 2 and n = 3 have no solutions', () => {
    expect(solveNQueens(2)).toEqual([]);
    expect(solveNQueens(3)).toEqual([]);
  });

  it('n = 5 has 10 valid distinct solutions', () => {
    const result = solveNQueens(5);
    expect(result).toHaveLength(10);
    expect(new Set(normalize(result)).size).toBe(10);
    for (const b of result) expect(isValidBoard(b, 5)).toBe(true);
  });

  it('n = 6 has exactly these 4 solutions', () => {
    expect(normalize(solveNQueens(6))).toEqual(
      normalize([
        ['.Q....', '...Q..', '.....Q', 'Q.....', '..Q...', '....Q.'],
        ['..Q...', '.....Q', '.Q....', '....Q.', 'Q.....', '...Q..'],
        ['...Q..', 'Q.....', '....Q.', '.Q....', '.....Q', '..Q...'],
        ['....Q.', '..Q...', 'Q.....', '.....Q', '...Q..', '.Q....'],
      ]),
    );
  });

  it('matches the known counts for n = 1..8', () => {
    const counts = [1, 0, 0, 2, 10, 4, 40, 92];
    for (let n = 1; n <= 8; n++) {
      expect(solveNQueens(n)).toHaveLength(counts[n - 1]);
    }
  });

  it('n = 8: all 92 boards are valid and distinct', () => {
    const result = solveNQueens(8);
    expect(new Set(normalize(result)).size).toBe(92);
    for (const b of result) expect(isValidBoard(b, 8)).toBe(true);
  });

  it('solution set is closed under left-right mirroring (n = 7)', () => {
    const result = solveNQueens(7);
    const keys = new Set(normalize(result));
    for (const b of result) {
      const mirrored = b.map((row) => [...row].reverse().join(''));
      expect(keys.has(mirrored.join('|'))).toBe(true);
    }
  });

  it('n = 9 has 352 valid distinct solutions', () => {
    const result = solveNQueens(9);
    expect(result).toHaveLength(352);
    expect(new Set(normalize(result)).size).toBe(352);
    for (const b of result) expect(isValidBoard(b, 9)).toBe(true);
  });
});
