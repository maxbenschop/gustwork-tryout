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
