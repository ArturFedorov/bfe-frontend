const DAY = 1440;

/** Returns the next time (wrapping past midnight) formed by reusing the digits of time. */
export function nextClosestTime(time: string): string {
  const digits = [time[0], time[1], time[3], time[4]];
  const toMinutes = (h: number, m: number) => h * 60 + m;

  const original = toMinutes(Number(time.slice(0, 2)), Number(time.slice(3)));

  let bestGap = Infinity;
  let best = time;
  const slots: string[] = [];

  const build = () => {
    if (slots.length === 4) {
      const h = Number(slots[0] + slots[1]);
      const m = Number(slots[2] + slots[3]);
      if (h >= 24 || m >= 60) return;

      let gap = (toMinutes(h, m) - original + DAY) % DAY;
      if (gap === 0) gap = DAY;

      if (gap < bestGap) {
        bestGap = gap;
        best = `${slots[0]}${slots[1]}:${slots[2]}${slots[3]}`;
      }

      return;
    }

    for (const d of digits) {
      slots.push(d);
      build();
      slots.pop();
    }
  };

  build();
  return best;
}
