import assert from "node:assert/strict";
import { test } from "node:test";
import { padEnd, slugify, titleCase } from "./text.ts";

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
