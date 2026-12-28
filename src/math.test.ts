import assert from "node:assert/strict";
import { test } from "node:test";
import { clamp } from "./math.ts";

test("clamp keeps a value inside the range", () => {
  assert.equal(clamp(7, 0, 10), 7);
});

test("clamp limits a value outside the range", () => {
  assert.equal(clamp(-3, 0, 10), 0);
  assert.equal(clamp(15, 0, 10), 10);
});

test("clamp includes both bounds", () => {
  assert.equal(clamp(0, 0, 10), 0);
  assert.equal(clamp(10, 0, 10), 10);
});

test("clamp handles negative and fractional numbers", () => {
  assert.equal(clamp(-20, -10, -5), -10);
  assert.equal(clamp(1.5, 0, 1), 1);
});

test("clamp accepts equal and infinite bounds", () => {
  assert.equal(clamp(7, 3, 3), 3);
  assert.equal(clamp(15, -Infinity, 10), 10);
});

test("clamp rejects min greater than max", () => {
  assert.throws(() => clamp(5, 10, 0), RangeError);
});
