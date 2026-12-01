/** Returns the minimum number of parenthesis insertions that make `s` valid. */
export function minAddToMakeValid(s: string): number {
  let open = 0;
  let close = 0;

  for (let i = 0; i < s.length; i++) {
    if (s[i] === '(') {
      open++;
    } else if (open > 0) {
      open--;
    } else {
      close++;
    }
  }

  return open + close;
}
