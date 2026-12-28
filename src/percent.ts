/** Formats a ratio as a percentage with at most one decimal, e.g. 0.125 -> "12.5%". */
export function formatPercent(ratio: number): string {
  if (!Number.isFinite(ratio)) throw new RangeError("ratio must be a finite number");
  const tenths = Math.round(Math.abs(ratio) * 1000);
  const sign = ratio < 0 && tenths !== 0 ? "-" : "";
  const whole = Math.floor(tenths / 10);
  const fraction = tenths % 10;
  return fraction === 0 ? `${sign}${whole}%` : `${sign}${whole}.${fraction}%`;
}

/** Parses "12.5%" into a ratio, 0.125. Reads what formatPercent writes. Throws on anything else. */
export function parsePercent(text: string): number {
  const cleaned = text.trim();
  const match = /^(-?)(\d+)(?:\.(\d))?%$/.exec(cleaned);
  if (!match) throw new SyntaxError(`not a percent: "${text}"`);
  const [, sign = "", whole = "0", decimal = "0"] = match;
  const tenths = Number(whole + decimal);
  if (tenths === 0) return 0;
  return (sign === "-" ? -tenths : tenths) / 1000;
}
