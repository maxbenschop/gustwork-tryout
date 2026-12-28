import assert from "node:assert/strict";
import { test } from "node:test";
import { clamp } from "./math.ts";

test("clamp leaves a value inside the range unchanged", () => {
  assert.equal(clamp(5, 0, 10), 5);
});

test("clamp limits a value outside the range", () => {
  assert.equal(clamp(-3, 0, 10), 0);
  assert.equal(clamp(12, 0, 10), 10);
});

test("clamp includes both bounds", () => {
  assert.equal(clamp(0, 0, 10), 0);
  assert.equal(clamp(10, 0, 10), 10);
});

test("clamp accepts an empty-width range", () => {
  assert.equal(clamp(5, 3, 3), 3);
});

test("clamp rejects min greater than max", () => {
  assert.throws(() => clamp(5, 10, 0), RangeError);
});

test("clamp propagates NaN", () => {
  assert.equal(clamp(NaN, 0, 10), NaN);
  assert.equal(clamp(5, NaN, 10), NaN);
  assert.equal(clamp(5, 0, NaN), NaN);
});
