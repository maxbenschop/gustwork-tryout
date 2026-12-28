/** Formats a ratio as a percentage with at most one decimal, e.g. 0.125 -> "12.5%". */
export function formatPercent(ratio: number): string {
  if (!Number.isFinite(ratio)) throw new RangeError("ratio must be a finite number");
  const tenths = Math.round(Math.abs(ratio) * 1000);
  const sign = ratio < 0 && tenths !== 0 ? "-" : "";
  const whole = Math.floor(tenths / 10);
  const fraction = tenths % 10;
  return fraction === 0 ? `${sign}${whole}%` : `${sign}${whole}.${fraction}%`;
}
