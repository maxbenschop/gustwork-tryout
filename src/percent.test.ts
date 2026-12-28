import assert from "node:assert/strict";
import { test } from "node:test";
import { formatPercent } from "./percent.ts";

test("formatPercent scales a ratio and drops trailing zeros", () => {
  assert.equal(formatPercent(0.125), "12.5%");
  assert.equal(formatPercent(0.5), "50%");
  assert.equal(formatPercent(1), "100%");
  assert.equal(formatPercent(0), "0%");
  assert.equal(formatPercent(0.333), "33.3%");
});

test("formatPercent rounds to one decimal, halves away from zero", () => {
  assert.equal(formatPercent(0.1234), "12.3%");
  assert.equal(formatPercent(0.00125), "0.1%");
  assert.equal(formatPercent(0.0004), "0%");
  assert.equal(formatPercent(0.0625), "6.3%");
});

test("formatPercent keeps the sign and never prints -0%", () => {
  assert.equal(formatPercent(-0.25), "-25%");
  assert.equal(formatPercent(-0.0625), "-6.3%");
  assert.equal(formatPercent(-0.00001), "0%");
});

test("formatPercent rejects non-finite numbers", () => {
  assert.throws(() => formatPercent(NaN), RangeError);
  assert.throws(() => formatPercent(Infinity), RangeError);
  assert.throws(() => formatPercent(-Infinity), RangeError);
});
