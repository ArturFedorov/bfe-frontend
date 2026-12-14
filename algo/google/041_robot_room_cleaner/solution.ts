import type { Robot } from './robot_room_cleaner';

export type { Robot };

// Headings in clockwise order: up, right, down, left.
const DIRS: [number, number][] = [
  [-1, 0],
  [0, 1],
  [1, 0],
  [0, -1],
];

/** Cleans every open cell reachable from the robot's (unknown) starting position. */
export function cleanRoom(robot: Robot): void {
  const visited = new Set<string>();

  const goBack = (): void => {
    robot.turnRight();
    robot.turnRight();
    robot.move();
    robot.turnRight();
    robot.turnRight();
  };

  // Coordinates are relative to the start; on return the robot is back at (r, c) facing dir.
  const dfs = (r: number, c: number, dir: number): void => {
    visited.add(`${r},${c}`);
    robot.clean();
    for (let k = 0; k < 4; k++) {
      const d = (dir + k) % 4;
      const nr = r + DIRS[d][0];
      const nc = c + DIRS[d][1];
      if (!visited.has(`${nr},${nc}`) && robot.move()) {
        dfs(nr, nc, d);
        goBack();
      }
      robot.turnRight();
    }
  };

  dfs(0, 0, 0);
}
