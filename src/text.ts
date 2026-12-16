/** Upper-cases the first letter of every word: "line items" -> "Line Items". */
export function titleCase(text: string): string {
  return text.replace(/\b[a-z]/g, (letter) => letter.toUpperCase());
}

/** Pads with spaces on the right to the given width: padEnd("ab", 4) -> "ab  ". Never truncates. */
export function padEnd(text: string, width: number): string {
  if (!Number.isInteger(width) || width < 0) throw new RangeError("width must be a whole number, zero or more");
  const length = [...text].length;
  return length >= width ? text : text + " ".repeat(width - length);
}

/** Cuts text to at most max characters, ending with "…" when it cut: truncate("Hello, World", 8) -> "Hello, …". */
export function truncate(text: string, max: number): string {
  if (!Number.isInteger(max) || max < 0) throw new RangeError("max must be a whole number, zero or more");
  const chars = [...text];
  if (chars.length <= max) return text;
  if (max === 0) return "";
  return chars.slice(0, max - 1).join("") + "…";
}

/** Makes a URL slug: "Hello, World!" -> "hello-world". */
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\p{L}\p{Nd}]+/gu, "-")
    .replace(/^-|-$/g, "");
}
