const DAY = 24 * 60;

function toMinutes(h: number, m: number): number {
  return h * 60 + m;
}

function two(n: number): string {
  return String(n).padStart(2, '0');
}

/** Returns the next time (wrapping past midnight) formed by reusing the digits of time. */
export function nextClosestTime(time: string): string {
  const [h0, m0] = time.split(':').map(Number);
  const original = toMinutes(h0, m0);

  const digits = [...new Set(time.replace(':', '').split('').map(Number))];

  let bestGap = Infinity;
  let best = time;

  const build = (slots: number[]): void => {
    if (slots.length === 4) {
      const h = slots[0] * 10 + slots[1];
      const m = slots[2] * 10 + slots[3];

      if (h > 23 || m > 59) return;

      let gap = (toMinutes(h, m) - original + DAY) % DAY;

      if (gap === 0) gap = DAY;

      if (gap < bestGap) {
        bestGap = gap;
        best = `${two(h)}:${two(m)}`;
      }
      return;
    }

    for (const d of digits) {
      slots.push(d);
      build(slots);
      slots.pop();
    }
  };

  build([]);
  return best;
}
