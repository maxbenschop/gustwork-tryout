/** Formats a ratio as a percentage, e.g. 0.125 -> "12.5%". Rounds to one decimal, halves away from zero. */
export function formatPercent(ratio: number): string {
  if (!Number.isFinite(ratio)) throw new RangeError("ratio must be a finite number");
  const tenths = Math.sign(ratio) * Math.round(Math.abs(ratio) * 1000);
  return `${tenths / 10}%`;
}
