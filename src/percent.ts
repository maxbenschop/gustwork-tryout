/** Formats a ratio as a percentage, e.g. 0.125 -> "12.5%". Rounds to one decimal, halves away from zero. */
export function formatPercent(ratio: number): string {
  if (!Number.isFinite(ratio)) throw new RangeError("ratio must be a finite number");
  const tenths = Math.sign(ratio) * Math.round(Math.abs(ratio) * 1000);
  return `${tenths / 10}%`;
}

/** Parses "12.5%" or "-25%" into a ratio, e.g. "12.5%" -> 0.125. Throws on anything else. */
export function parsePercent(text: string): number {
  const match = /^(-?)(\d+)(?:\.(\d+))?%$/.exec(text);
  if (!match) throw new SyntaxError(`not a percent: "${text}"`);
  const [, sign, whole, fraction = ""] = match;
  // Build the decimal digits directly: dividing by 100 gives float noise (33.3 / 100 is not 0.333).
  const value = Number(`${whole}${fraction}e-${fraction.length + 2}`);
  return sign && value !== 0 ? -value : value;
}
