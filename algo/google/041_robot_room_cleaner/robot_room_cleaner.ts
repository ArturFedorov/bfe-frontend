/** Control interface of the cleaning robot (LeetCode 489). */
export interface Robot {
  /** Steps forward; returns false and stays in place if the cell ahead is blocked. */
  move(): boolean;
  /** Rotates 90 degrees counter-clockwise. */
  turnLeft(): void;
  /** Rotates 90 degrees clockwise. */
  turnRight(): void;
  /** Cleans the current cell. */
  clean(): void;
}

/** Cleans every open cell reachable from the robot's (unknown) starting position. */
export function cleanRoom(robot: Robot): void {
  // TODO: implement
  throw new Error('Not implemented');
}
