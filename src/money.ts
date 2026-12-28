/** The currency `formatCents` uses when none is given. An ISO 4217 code. */
export const DEFAULT_CURRENCY: string = "EUR";

/** Formats an amount in cents, e.g. 123456 -> "1,234.56 EUR". */
export function formatCents(cents: number, currency: string = DEFAULT_CURRENCY): string {
  if (!Number.isInteger(cents)) throw new RangeError("cents must be a whole number");
  const sign = cents < 0 ? "-" : "";
  const abs = Math.abs(cents);
  const whole = String(Math.floor(abs / 100)).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  const fraction = String(abs % 100).padStart(2, "0");
  return `${sign}${whole}.${fraction} ${currency}`;
}

/** Parses "1,234.56" or "12" into cents. Throws on anything else. */
export function parseAmount(text: string): number {
  const cleaned = text.trim().replace(/,/g, "");
  if (!/^-?\d+(\.\d{1,2})?$/.test(cleaned)) throw new SyntaxError(`not an amount: "${text}"`);
  const [whole = "0", fraction = ""] = cleaned.replace("-", "").split(".");
  const cents = Number(whole) * 100 + Number(fraction.padEnd(2, "0"));
  return cleaned.startsWith("-") ? -cents : cents;
}
