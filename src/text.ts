/** Upper-cases the first letter of every word: "line items" -> "Line Items". */
export function titleCase(text: string): string {
  return text.replace(/(?<![\p{L}\p{M}\p{Nd}_])(?!µ)\p{Ll}/gu, (letter) => letter.toUpperCase());
}

/** Upper-cases only the first character: "line items" -> "Line items". */
export function capitalize(text: string): string {
  return text.replace(/^./su, (first) => first.toUpperCase());
}

/** Makes a URL slug: "Hello, World!" -> "hello-world". */
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/['’]/gu, "")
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

/** Lower-cases the words and joins them with hyphens: "Ada Lovelace" -> "ada-lovelace". */
export function kebabCase(text: string): string {
  return slugify(text);
}

/** Counts a word, using plural (default: word + "s") unless the count is 1: ("item", 3) -> "3 items". */
export function pluralize(word: string, count: number, plural: string = `${word}s`): string {
  return `${count} ${count === 1 ? word : plural}`;
}
