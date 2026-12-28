import assert from "node:assert/strict";
import { test } from "node:test";
import { clamp } from "./math.ts";

test("clamp returns a value inside the range unchanged", () => {
  assert.equal(clamp(7, 0, 10), 7);
});

test("clamp limits values above and below the range", () => {
  assert.equal(clamp(15, 0, 10), 10);
  assert.equal(clamp(-3, 0, 10), 0);
});

test("clamp returns the boundaries as-is", () => {
  assert.equal(clamp(0, 0, 10), 0);
  assert.equal(clamp(10, 0, 10), 10);
});

test("clamp returns the bound when min equals max", () => {
  assert.equal(clamp(5, 3, 3), 3);
});

test("clamp works with negative ranges", () => {
  assert.equal(clamp(-20, -10, -5), -10);
});

test("clamp rejects a min greater than max", () => {
  assert.throws(() => clamp(5, 10, 0), RangeError);
});
