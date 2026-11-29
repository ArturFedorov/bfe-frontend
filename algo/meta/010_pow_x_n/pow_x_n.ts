/** Returns x raised to the integer power n, in O(log n) multiplications. */
export function myPow(x: number, n: number): number {
  if (n < 0) {
    x = 1 / x;
    n = -n;
  }

  const half = (num: number): number => {
    if (num === 0) return 1;

    const h = half(Math.floor(num / 2));
    return num % 2 === 0 ? h * h : h * h * x;
  };

  return half(n);
}
