import assert from "node:assert/strict";
import { test } from "node:test";
import { formatPercent } from "./percent.ts";

test("formatPercent turns a ratio into a percentage without a trailing .0", () => {
  assert.equal(formatPercent(0.125), "12.5%");
  assert.equal(formatPercent(0.5), "50%");
  assert.equal(formatPercent(1), "100%");
  assert.equal(formatPercent(0), "0%");
});

test("formatPercent rounds to one decimal place", () => {
  assert.equal(formatPercent(0.12345), "12.3%");
});

test("formatPercent keeps the sign of negative ratios", () => {
  assert.equal(formatPercent(-0.125), "-12.5%");
  assert.equal(formatPercent(-0), "0%");
});

test("formatPercent rejects values that are not finite", () => {
  assert.throws(() => formatPercent(NaN), RangeError);
  assert.throws(() => formatPercent(Infinity), RangeError);
  assert.throws(() => formatPercent(-Infinity), RangeError);
});
