# 041. Robot Room Cleaner (LeetCode 489)

**Difficulty:** Hard
**Topics:** Backtracking, Depth-First Search, Interactive

---

## Description

A cleaning robot is placed somewhere in a room modelled as a grid of open and blocked
cells. You do not see the grid, do not know its size, and do not know the robot's
coordinates. The robot starts on an open cell facing **up** and can only be controlled
through this interface:

```ts
interface Robot {
  move(): boolean;   // step forward; returns false (and stays put) if the cell ahead is blocked or off the grid
  turnLeft(): void;  // rotate 90 degrees counter-clockwise in place
  turnRight(): void; // rotate 90 degrees clockwise in place
  clean(): void;     // clean the current cell
}
```

Implement `cleanRoom(robot)` so that every open cell reachable from the start is cleaned.
The robot may end anywhere, facing any direction.

## Examples

```ts
// Hidden room (1 = open, 0 = blocked), robot starts at row 1, col 3, facing up:
// [1, 1, 1, 1, 1, 0, 1, 1]
// [1, 1, 1, 1, 1, 0, 1, 1]
// [1, 0, 1, 1, 1, 1, 1, 1]
// [0, 0, 0, 1, 0, 0, 0, 0]
// [1, 1, 1, 1, 1, 1, 1, 1]
cleanRoom(robot); // afterwards all 30 open cells have been cleaned
```

## Constraints

- The room has `1 <= m, n <= 100` cells per side, each open or blocked.
- The starting cell is open.
- All edges of the grid count as walls.

## Target

DFS with a self-chosen coordinate system: treat the start as `(0, 0)`, track the current
heading yourself, keep a `visited` set of relative coordinates, and after exploring a
neighbour physically back up (turn around, move, turn around). O(open cells) time and
space; tests check every reachable open cell is cleaned, the robot never stands on a
blocked cell, and `move()` is called at most 4 times per reachable cell plus once per
backtrack step (a fixed linear bound) — re-exploring already visited cells fails that
bound. The largest test is a fully open 50 x 50 room (recursion depth up to 2,500 is
fine; a 100 x 100 open room can overflow the default Node stack with recursive DFS).

## Interviewer follow-up

- Why does the robot need to physically walk back, and why must it restore its heading?
- Do it with an explicit stack instead of recursion (100 x 100 open room = 10^4 depth).
- What if `clean()` is expensive and you also want to minimise total moves?
