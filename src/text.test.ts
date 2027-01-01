import assert from "node:assert/strict";
import { test } from "node:test";
import { capitalize, initials, kebabCase, pluralize, slugify, titleCase } from "./text.ts";

test("titleCase capitalises each word", () => {
  assert.equal(titleCase("line items"), "Line Items");
  assert.equal(titleCase("already Done"), "Already Done");
  assert.equal(titleCase(""), "");
});

test("titleCase handles accented letters", () => {
  assert.equal(titleCase("crème brûlée"), "Crème Brûlée"); // precomposed accents
  assert.equal(titleCase("crème brûlée".normalize("NFD")), "Crème Brûlée".normalize("NFD"));
  assert.equal(titleCase("café au lait"), "Café Au Lait");
  assert.equal(titleCase("émile zola"), "Émile Zola");
  assert.equal(titleCase("CRÈME"), "CRÈME");
  assert.equal(titleCase("mary-jane"), "Mary-Jane");
  assert.equal(titleCase("500 µg"), "500 µg"); // micro sign (U+00B5)
});

test("capitalize upper-cases only the first character", () => {
  assert.equal(capitalize("line items"), "Line items");
  assert.equal(capitalize("already Done"), "Already Done");
  assert.equal(capitalize("x"), "X");
  assert.equal(capitalize(""), "");
});

test("slugify makes a lower-case dash-separated slug", () => {
  assert.equal(slugify("Line Items"), "line-items");
  assert.equal(slugify("  Hello,   World!  "), "hello-world");
  assert.equal(slugify("already-slugged"), "already-slugged");
  assert.equal(slugify("a--b__c"), "a-b-c");
  assert.equal(slugify("100% sure"), "100-sure");
  assert.equal(slugify("Café 2024"), "café-2024");
  assert.equal(slugify(""), "");
  assert.equal(slugify("!!!"), "");
});

test("initials takes the first letter of each word", () => {
  assert.equal(initials(""), ""); // empty string
  assert.equal(initials("   "), ""); // only whitespace
  assert.equal(initials("ada lovelace"), "AL");
  assert.equal(initials("grace"), "G");
  assert.equal(initials("  ada   lovelace  "), "AL");
  assert.equal(initials("émile zola"), "ÉZ"); // type é precomposed (U+00E9)
  assert.equal(initials("😀 smile"), "😀S");
  assert.equal(initials("mary-jane"), "M");
});

test("kebabCase returns an empty string for an empty string", () => {
  assert.equal(kebabCase(""), "");
});

test("kebabCase lower-cases words and joins them with hyphens", () => {
  assert.equal(kebabCase("   "), "");
  assert.equal(kebabCase("!!!"), "");
  assert.equal(kebabCase("Ada Lovelace"), "ada-lovelace");
  assert.equal(kebabCase("grace"), "grace");
  assert.equal(kebabCase("  Ada   Lovelace  "), "ada-lovelace");
  assert.equal(kebabCase("already-kebab"), "already-kebab");
  assert.equal(kebabCase("hello_world"), "hello-world");
  assert.equal(kebabCase("Hello, World!"), "hello-world");
  assert.equal(kebabCase("Café 2024"), "café-2024"); // precomposed é (U+00E9)
});

test("pluralize adds \"s\" unless the count is 1", () => {
  assert.equal(pluralize("item", 1), "1 item");
  assert.equal(pluralize("item", 3), "3 items");
  assert.equal(pluralize("item", 0), "0 items");
  assert.equal(pluralize("line item", 2), "2 line items");
  assert.equal(pluralize("item", 1.5), "1.5 items");
});

test("pluralize uses the given plural unless the count is 1", () => {
  assert.equal(pluralize("person", 2, "people"), "2 people");
  assert.equal(pluralize("person", 0, "people"), "0 people");
  assert.equal(pluralize("person", 1, "people"), "1 person");
});
