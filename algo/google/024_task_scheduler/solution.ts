/** Returns the minimum number of CPU intervals needed to run all tasks with cooldown n. */
export function leastInterval(tasks: string[], n: number): number {
  const freq = new Map<string, number>();
  for (const t of tasks) freq.set(t, (freq.get(t) ?? 0) + 1);
  let maxFreq = 0;
  for (const f of freq.values()) maxFreq = Math.max(maxFreq, f);
  let maxCount = 0;
  for (const f of freq.values()) if (f === maxFreq) maxCount++;
  // Frame: (maxFreq - 1) blocks of length n + 1, plus a final block of the
  // most frequent tasks. If other tasks overflow the idle slots, no idling is needed.
  return Math.max(tasks.length, (maxFreq - 1) * (n + 1) + maxCount);
}
