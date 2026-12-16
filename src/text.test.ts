import assert from "node:assert/strict";
import { test } from "node:test";
import { padEnd, slugify, titleCase, truncate } from "./text.ts";

test("titleCase capitalises each word", () => {
  assert.equal(titleCase("line items"), "Line Items");
  assert.equal(titleCase("already Done"), "Already Done");
  assert.equal(titleCase(""), "");
});

test("padEnd pads on the right and never truncates", () => {
  assert.equal(padEnd("ab", 4), "ab  ");
  assert.equal(padEnd("ab", 2), "ab");
  assert.equal(padEnd("abc", 2), "abc");
  assert.equal(padEnd("", 3), "   ");
  assert.equal(padEnd("", 0), "");
  assert.equal(padEnd("é", 3), "é  ");
  assert.throws(() => padEnd("a", -1), RangeError);
  assert.throws(() => padEnd("a", 1.5), RangeError);
});

test("truncate cuts to at most max characters and ends with an ellipsis when it cut", () => {
  assert.equal(truncate("Hello, World", 8), "Hello, …");
  assert.equal(truncate("short", 10), "short");
  assert.equal(truncate("exact", 5), "exact");
  assert.equal(truncate("abcdef", 1), "…");
  assert.equal(truncate("abcdef", 0), "");
  assert.equal(truncate("", 3), "");
  assert.equal(truncate("héllo wörld", 6), "héllo…");
  assert.equal(truncate("😀😀😀", 2), "😀…");
  assert.throws(() => truncate("a", -1), RangeError);
  assert.throws(() => truncate("a", 2.5), RangeError);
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
