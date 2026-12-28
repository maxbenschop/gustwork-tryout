import assert from "node:assert/strict";
import { test } from "node:test";
import { formatPercent } from "./percent.ts";

test("formatPercent formats whole and fractional percentages", () => {
  assert.equal(formatPercent(0.125), "12.5%");
  assert.equal(formatPercent(0.5), "50%");
  assert.equal(formatPercent(1), "100%");
  assert.equal(formatPercent(0), "0%");
  assert.equal(formatPercent(0.25), "25%");
});

test("formatPercent keeps at most one decimal", () => {
  assert.equal(formatPercent(0.1234), "12.3%");
  assert.equal(formatPercent(0.1256), "12.6%");
});

test("formatPercent handles negatives and avoids -0", () => {
  assert.equal(formatPercent(-0.25), "-25%");
  assert.equal(formatPercent(-0.0001), "0%");
});

test("formatPercent allows ratios above one", () => {
  assert.equal(formatPercent(1.5), "150%");
});

test("formatPercent rejects non-finite numbers", () => {
  assert.throws(() => formatPercent(NaN), RangeError);
  assert.throws(() => formatPercent(Infinity), RangeError);
});
