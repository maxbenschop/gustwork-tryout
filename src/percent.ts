/** Formats a ratio as a percentage with at most one decimal: 0.125 -> "12.5%". */
export function formatPercent(ratio: number): string {
  if (!Number.isFinite(ratio)) throw new RangeError("ratio must be a finite number");
  return `${Math.round(ratio * 1000) / 10}%`;
}
