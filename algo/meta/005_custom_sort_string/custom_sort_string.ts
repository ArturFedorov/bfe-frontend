/** Permutes `s` so that characters appearing in `order` follow that order. */
export function customSortString(order: string, s: string): string {
  const count = new Map<string, number>();
  let output: string[] = [];

  for (const char of s) {
    count.set(char, (count.get(char) ?? 0) + 1);
  }

  for (const char of order) {
    if (count.has(char)) {
      output.push(char.repeat(count.get(char)!));
      count.delete(char);
    }
  }

  for (const [ch, c] of count) output.push(ch.repeat(c));

  return output.join('');
}
