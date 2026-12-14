/** Returns the number of car fleets that arrive at target. */
export function carFleet(
  target: number,
  position: number[],
  speed: number[],
): number {
  const order = position
    .map((_, i) => i)
    .sort((x, y) => position[y] - position[x]);
  // Walking from the car closest to target, a car starts a new fleet only if it
  // would arrive strictly later than the fleet directly ahead of it.
  const stack: number[] = [];
  for (const i of order) {
    const time = (target - position[i]) / speed[i];
    if (stack.length === 0 || time > stack[stack.length - 1]) stack.push(time);
  }
  return stack.length;
}
