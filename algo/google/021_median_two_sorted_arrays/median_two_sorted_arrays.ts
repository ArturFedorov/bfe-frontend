/** Returns the median of two sorted arrays in O(log(min(m, n))). */
export function findMedianSortedArrays(a: number[], b: number[]): number {
  if (a.length > b.length) return findMedianSortedArrays(b, a);

  const m = a.length;
  const n = b.length;
  const half = Math.floor((m + n + 1) / 2);

  let low = 0;
  let high = m;

  while (low <= high) {
    const i = Math.floor((low + high) / 2);
    const j = half - i;

    const aLeft = i > 0 ? a[i - 1] : -Infinity;
    const aRight = i < m ? a[i] : Infinity;
    const bLeft = j > 0 ? b[j - 1] : -Infinity;
    const bRight = j < n ? b[j] : Infinity;

    if (aLeft <= bRight && bLeft <= aRight) {
      const maxLeft = Math.max(aLeft, bLeft);
      if ((m + n) % 2 === 1) return maxLeft;

      return (maxLeft + Math.min(aRight, bRight)) / 2;
    }

    if (aLeft > bRight) high = i - 1;
    else low = i + 1;
  }

  throw new Error('inputs not sorted');
}
