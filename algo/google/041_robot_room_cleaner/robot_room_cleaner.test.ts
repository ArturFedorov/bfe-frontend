import { cleanRoom, Robot } from './robot_room_cleaner';

const DIRS: [number, number][] = [
  [-1, 0],
  [0, 1],
  [1, 0],
  [0, -1],
];

/** Simulated robot over a hidden grid (1 = open, 0 = blocked), starting facing up. */
class SimRobot implements Robot {
  dir = 0;
  moves = 0;
  turns = 0;
  readonly cleaned = new Set<string>();
  readonly stoodOn = new Set<string>();

  constructor(
    private readonly room: number[][],
    private row: number,
    private col: number,
  ) {
    this.stoodOn.add(`${row},${col}`);
  }

  move(): boolean {
    this.moves++;
    const r = this.row + DIRS[this.dir][0];
    const c = this.col + DIRS[this.dir][1];
    if (r < 0 || r >= this.room.length || c < 0 || c >= this.room[0].length)
      return false;
    if (this.room[r][c] !== 1) return false;
    this.row = r;
    this.col = c;
    this.stoodOn.add(`${r},${c}`);
    return true;
  }

  turnLeft(): void {
    this.turns++;
    this.dir = (this.dir + 3) % 4;
  }

  turnRight(): void {
    this.turns++;
    this.dir = (this.dir + 1) % 4;
  }

  clean(): void {
    this.cleaned.add(`${this.row},${this.col}`);
  }
}

/** Open cells reachable from (row, col), as "r,c" keys. */
const reachable = (room: number[][], row: number, col: number): Set<string> => {
  const seen = new Set<string>([`${row},${col}`]);
  const stack: [number, number][] = [[row, col]];
  while (stack.length) {
    const [r, c] = stack.pop()!;
    for (const [dr, dc] of DIRS) {
      const nr = r + dr;
      const nc = c + dc;
      const key = `${nr},${nc}`;
      if (
        nr >= 0 &&
        nr < room.length &&
        nc >= 0 &&
        nc < room[0].length &&
        room[nr][nc] === 1 &&
        !seen.has(key)
      ) {
        seen.add(key);
        stack.push([nr, nc]);
      }
    }
  }
  return seen;
};

/** Runs cleanRoom and checks coverage, safety and a linear bound on robot calls. */
const runAndCheck = (room: number[][], row: number, col: number): SimRobot => {
  const robot = new SimRobot(room, row, col);
  cleanRoom(robot);
  const expected = reachable(room, row, col);
  expect([...robot.cleaned].sort()).toEqual([...expected].sort());
  for (const key of robot.stoodOn) {
    const [r, c] = key.split(',').map(Number);
    expect(room[r][c]).toBe(1);
  }
  // Each cell: <= 4 forward probes + 1 move to come back; turns: 4 + 4 per backtrack.
  expect(robot.moves).toBeLessThanOrEqual(5 * expected.size);
  expect(robot.turns).toBeLessThanOrEqual(8 * expected.size);
  return robot;
};

describe('cleanRoom', () => {
  it('cleans the README room', () => {
    const room = [
      [1, 1, 1, 1, 1, 0, 1, 1],
      [1, 1, 1, 1, 1, 0, 1, 1],
      [1, 0, 1, 1, 1, 1, 1, 1],
      [0, 0, 0, 1, 0, 0, 0, 0],
      [1, 1, 1, 1, 1, 1, 1, 1],
    ];
    const robot = runAndCheck(room, 1, 3);
    expect(robot.cleaned.size).toBe(30);
  });

  it('cleans a single-cell room', () => {
    const robot = runAndCheck([[1]], 0, 0);
    expect(robot.cleaned.size).toBe(1);
  });

  it('cleans only the start when it is boxed in', () => {
    const room = [
      [1, 0, 1],
      [0, 1, 0],
      [1, 0, 1],
    ];
    const robot = runAndCheck(room, 1, 1);
    expect([...robot.cleaned]).toEqual(['1,1']);
  });

  it('does not reach a disconnected region', () => {
    const room = [
      [1, 1, 0, 1, 1],
      [1, 1, 0, 1, 1],
    ];
    const robot = runAndCheck(room, 0, 0);
    expect(robot.cleaned.has('0,3')).toBe(false);
    expect(robot.cleaned.size).toBe(4);
  });

  it('cleans a single row starting in the middle', () => {
    runAndCheck([new Array<number>(9).fill(1)], 0, 4);
  });

  it('cleans a single column starting at the bottom', () => {
    runAndCheck(
      Array.from({ length: 7 }, () => [1]),
      6,
      0,
    );
  });

  it('cleans a room with a loop around a pillar', () => {
    const room = [
      [1, 1, 1, 1],
      [1, 0, 0, 1],
      [1, 0, 0, 1],
      [1, 1, 1, 1],
    ];
    const robot = runAndCheck(room, 3, 2);
    expect(robot.cleaned.size).toBe(12);
  });

  it('cleans a serpentine corridor', () => {
    const n = 21;
    const room = Array.from({ length: n }, (_, r) =>
      Array.from({ length: n }, (_, c) => {
        if (r % 2 === 0) return 1;
        const gapAtRight = r % 4 === 1;
        return (gapAtRight && c === n - 1) || (!gapAtRight && c === 0) ? 1 : 0;
      }),
    );
    const robot = runAndCheck(room, 0, 0);
    expect(robot.cleaned.size).toBe(11 * n + 10);
  });

  it('cleans a random room', () => {
    let seed = 12345;
    const rand = (): number => {
      seed = (seed * 48271) % 2147483647;
      return seed / 2147483647;
    };
    const room = Array.from({ length: 30 }, () =>
      Array.from({ length: 30 }, () => (rand() < 0.7 ? 1 : 0)),
    );
    room[15][15] = 1;
    runAndCheck(room, 15, 15);
  });

  it('cleans a fully open 50 x 50 room within the move bound', () => {
    const room = Array.from({ length: 50 }, () =>
      new Array<number>(50).fill(1),
    );
    const robot = runAndCheck(room, 25, 25);
    expect(robot.cleaned.size).toBe(2_500);
  });
});
