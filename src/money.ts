/** Formats an amount in cents, e.g. 123456 -> "1,234.56 USD". */
export function formatCents(cents: number, currency = "USD"): string {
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

/**
 * Takes `percent` off one invoice line and returns its price after the discount, in cents.
 * Each line is discounted and rounded on its own, and an invoice total is the sum of the
 * discounted lines: never apply the discount to the total.
 * Halves round up, or away from zero for negative amounts, so f(-x) == -f(x).
 * Throws RangeError unless `cents` is a safe integer and `percent` is from 0 to 100 with at
 * most two decimals.
 */
export function applyDiscount(cents: number, percent: number): number {
  const bp = Math.round(percent * 100); // basis points, so the price maths stays in integers
  if (!(percent >= 0 && percent <= 100) || bp / 100 !== percent) {
    throw new RangeError("percent must be from 0 to 100 with at most two decimals");
  }
  if (!Number.isSafeInteger(cents)) throw new RangeError("cents must be a safe whole number");
  const rounded = Number((BigInt(Math.abs(cents)) * BigInt(10000 - bp) + 5000n) / 10000n);
  return cents < 0 ? 0 - rounded : rounded; // 0 - 0 is 0, never -0
}
