/** Returns the minimum number of parenthesis insertions that make `s` valid. */
export function minAddToMakeValid(s: string): number {
  let open = 0;
  let closed = 0;

  for (const char of s) {
    if (char === '(') {
      open++;
    } else if (char === ')' && open > 0) {
      open--;
    } else {
      closed++;
    }
  }

  return open + closed;
}
