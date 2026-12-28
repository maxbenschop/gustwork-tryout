import assert from "node:assert/strict";
import { test } from "node:test";
import { capitalize, initials, slugify, titleCase, wordLengthsB } from "./text.ts";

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

test("wordLengthsB gives the length of each word", () => {
  assert.deepEqual(wordLengthsB("ada lovelace"), [3, 8]);
  assert.deepEqual(wordLengthsB("  a   bb  "), [1, 2]); // extra whitespace
  assert.deepEqual(wordLengthsB("mary-jane"), [9]); // dashes stay in the word
  assert.deepEqual(wordLengthsB("émile zola"), [5, 4]); // type é precomposed (U+00E9)
  assert.deepEqual(wordLengthsB("😀 smile"), [1, 5]); // counts code points, not UTF-16 units
});

test("wordLengthsB is empty for blank text", () => {
  assert.deepEqual(wordLengthsB(""), []);
  assert.deepEqual(wordLengthsB("   "), []);
});
