/** Returns the sum of two non-negative base-10 integers given as strings. */
export function addInBase(a: string, b: string, base = 10): string {
  let i = a.length - 1;
  let j = b.length - 1;
  let carry = 0;

  const out: number[] = [];

  while (i >= 0 || j >= 0 || carry) {
    const sum =
      (i >= 0 ? a.charCodeAt(i--) - 48 : 0) +
      (j >= 0 ? b.charCodeAt(j--) - 48 : 0) +
      carry;

    carry = Math.floor(sum / base);
    out.push(sum % base);
  }

  return out.reverse().join('');
}

export function addStrings(a: string, b: string): string {
  return addInBase(a, b);
}

/** Returns the sum of two non-negative base-2 integers given as strings. */
export function addBinary(a: string, b: string): string {
  return addInBase(a, b, 2);
}
