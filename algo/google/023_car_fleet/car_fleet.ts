/** Returns the number of car fleets that arrive at target. */
export function carFleet(
  target: number,
  position: number[],
  speed: number[],
): number {
  const cars = position.map((p, i) => [p, speed[i]]);
  cars.sort((a, b) => b[0] - a[0]);

  let fleets = 0;
  let fleetTime = 0;

  for (const [p, s] of cars) {
    const time = (target - p) / s;
    if (time > fleetTime) {
      fleets++;
      fleetTime = time;
    }
  }

  return fleets;
}
