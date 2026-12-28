/** Formats a ratio as a percentage with at most one decimal, e.g. 0.125 -> "12.5%". */
export function formatPercent(ratio: number): string {
  if (!Number.isFinite(ratio)) throw new RangeError("ratio must be a finite number");
  // One rounding step, to tenths of a percent. `|| 0` turns -0 into 0 so "-0%" is never printed.
  const tenths = Math.round(ratio * 1000) || 0;
  return `${tenths / 10}%`;
}

/** Parses "12.5%" into a ratio, 0.125. Reads what formatPercent writes; throws on anything else. */
export function parsePercent(text: string): number {
  const trimmed = text.trim();
  if (!/^-?\d+(\.\d)?%$/.test(trimmed)) throw new SyntaxError(`not a percentage: "${text}"`);
  return Number(trimmed.slice(0, -1)) / 100;
}
