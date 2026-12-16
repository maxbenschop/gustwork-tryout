import assert from "node:assert/strict";
import { test } from "node:test";
import { reverse, slugify, titleCase } from "./text.ts";

test("titleCase capitalises each word", () => {
  assert.equal(titleCase("line items"), "Line Items");
  assert.equal(titleCase("already Done"), "Already Done");
  assert.equal(titleCase(""), "");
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

test("reverse reverses by code point", () => {
  assert.equal(reverse("abc"), "cba");
  assert.equal(reverse("a😀b"), "b😀a");
  assert.equal(reverse(""), "");
});
