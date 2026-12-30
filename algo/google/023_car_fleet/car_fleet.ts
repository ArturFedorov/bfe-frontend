/** Returns the number of car fleets that arrive at target. */
export function carFleet(
  target: number,
  position: number[],
  speed: number[],
): number {
  const cars = position.map((pos, i) => [pos, (target - pos) / speed[i]]);
  cars.sort((a, b) => b[0] - a[0]);

  const stack: number[] = [];
  for (const [, time] of cars) {
    if (stack.length === 0 || time > stack[stack.length - 1]) {
      stack.push(time);
    }
  }

  return stack.length;
}
