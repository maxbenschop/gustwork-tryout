import assert from "node:assert/strict";
import { test } from "node:test";
import { capitalize, initials, slugify, titleCase, wordLengthsC } from "./text.ts";

test("titleCase capitalises each word", () => {
  assert.equal(titleCase("line items"), "Line Items");
  assert.equal(titleCase("already Done"), "Already Done");
  assert.equal(titleCase(""), "");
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

test("wordLengthsC gives the length of each whitespace-separated word", () => {
  assert.deepEqual(wordLengthsC("ada lovelace"), [3, 8]);
  assert.deepEqual(wordLengthsC("  ada \t lovelace\n"), [3, 8]);
  assert.deepEqual(wordLengthsC("grace"), [5]);
  assert.deepEqual(wordLengthsC("mary-jane"), [9]);
  assert.deepEqual(wordLengthsC("émile 😀x"), [5, 2]); // counts characters, not bytes or UTF-16 units
  assert.deepEqual(wordLengthsC(""), []); // empty string
  assert.deepEqual(wordLengthsC("   "), []); // only whitespace
});
