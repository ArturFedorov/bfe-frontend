/** Returns x raised to the integer power n, in O(log n) multiplications. */
export function myPow(x: number, n: number): number {
  if (n < 0) {
    x = 1 / x;
    n = -n;
  }

  const pow = (num: number): number => {
    if (num === 0) return 1;

    const half = pow(Math.floor(num / 2));
    return num % 2 === 0 ? half * half : half * half * x;
  };

  return pow(n);
}
