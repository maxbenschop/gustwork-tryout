/** Upper-cases the first letter of every word: "line items" -> "Line Items". */
export function titleCase(text: string): string {
  return text.replace(/\b[a-z]/g, (letter) => letter.toUpperCase());
}

/** Makes a URL slug: "Hello, World!" -> "hello-world". */
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\p{L}\p{Nd}]+/gu, "-")
    .replace(/^-|-$/g, "");
}

/** Reverses the text by code point: "a😀b" -> "b😀a". */
export function reverse(text: string): string {
  return [...text].reverse().join("");
}
