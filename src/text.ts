/** Upper-cases the first letter of every word: "line items" -> "Line Items". */
export function titleCase(text: string): string {
  return text.replace(/\b[a-z]/g, (letter) => letter.toUpperCase());
}
