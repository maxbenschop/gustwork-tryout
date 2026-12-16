// Everything the library exports. scripts/check-exports.sh keeps it complete.
export { formatCents, parseAmount } from "./money.ts";
export { reverse, slugify, titleCase } from "./text.ts";

/** Left-pads with spaces to length n: pad("7", 3) -> "  7". */
export function pad(s: string, n: number): string {
  return s.padStart(n, " ");
}
