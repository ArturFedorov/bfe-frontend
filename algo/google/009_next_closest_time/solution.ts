/** Returns the next time (wrapping past midnight) formed by reusing the digits of time. */
export function nextClosestTime(time: string): string {
  // Step forward minute by minute (at most 1440) until every digit is allowed.
  const allowed = new Set(time.replace(':', ''));
  const start = Number(time.slice(0, 2)) * 60 + Number(time.slice(3));
  for (let step = 1; step <= 1440; step++) {
    const t = (start + step) % 1440;
    const candidate =
      String(Math.floor(t / 60)).padStart(2, '0') +
      ':' +
      String(t % 60).padStart(2, '0');
    if ([...candidate.replace(':', '')].every((d) => allowed.has(d))) {
      return candidate;
    }
  }
  return time;
}
