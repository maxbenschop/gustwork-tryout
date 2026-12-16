import assert from "node:assert/strict";
import { test } from "node:test";
import { pad } from "./index.ts";

test("pad left-pads with spaces to length n", () => {
  assert.equal(pad("7", 3), "  7");
  assert.equal(pad("", 2), "  ");
});

test("pad returns the string unchanged when it is already long enough", () => {
  assert.equal(pad("abc", 2), "abc");
  assert.equal(pad("abc", 3), "abc");
});
