/** Formats a ratio as a percentage with at most one decimal: 0.125 -> "12.5%". */
export function formatPercent(ratio: number): string {
  if (!Number.isFinite(ratio)) throw new RangeError("ratio must be a finite number");
  return `${Math.round(ratio * 1000) / 10}%`;
}

/** Parses "12.5%" into a ratio: 0.125. Throws a SyntaxError on anything else, e.g. "12.5" (no percent sign). */
export function parsePercent(text: string): number {
  const cleaned = text.trim();
  if (!/^-?\d+(\.\d+)?%$/.test(cleaned)) throw new SyntaxError(`not a percentage: "${text}"`);
  return Number(cleaned.slice(0, -1)) / 100;
}
