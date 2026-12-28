import assert from "node:assert/strict";
import { test } from "node:test";
import { formatPercent } from "./percent.ts";

test("formatPercent formats a ratio as a percentage", () => {
  assert.equal(formatPercent(0.125), "12.5%");
  assert.equal(formatPercent(0.5), "50%");
  assert.equal(formatPercent(1), "100%");
  assert.equal(formatPercent(0), "0%");
  assert.equal(formatPercent(-0.25), "-25%");
});

test("formatPercent keeps at most one decimal", () => {
  assert.equal(formatPercent(0.12345), "12.3%");
  assert.equal(formatPercent(0.1267), "12.7%");
});

test("formatPercent never prints negative zero", () => {
  assert.equal(formatPercent(-0.0001), "0%");
});

test("formatPercent rejects non-finite numbers", () => {
  assert.throws(() => formatPercent(NaN), RangeError);
  assert.throws(() => formatPercent(Infinity), RangeError);
});
