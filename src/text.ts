/** Upper-cases the first letter of every word: "line items" -> "Line Items". */
export function titleCase(text: string): string {
  return text.replace(/\b[a-z]/g, (letter) => letter.toUpperCase());
}

/** Upper-cases only the first character: "line items" -> "Line items". */
export function capitalize(text: string): string {
  return text.replace(/^./su, (first) => first.toUpperCase());
}

/** Makes a URL slug: "Hello, World!" -> "hello-world". */
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\p{L}\p{Nd}]+/gu, "-")
    .replace(/^-|-$/g, "");
}

/** First letter of each word, upper-cased: "ada lovelace" -> "AL", "" -> "". */
export function initials(text: string): string {
  return text
    .split(/\s+/)
    .filter((word) => word !== "")
    .map((word) => [...word][0].toUpperCase())
    .join("");
}

/** Length of every whitespace-separated word: "ada lovelace" -> [3, 8], "" -> []. */
export function wordLengthsB(text: string): number[] {
  return text
    .split(/\s+/)
    .filter((word) => word !== "")
    .map((word) => [...word].length);
}
