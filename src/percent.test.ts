import assert from "node:assert/strict";
import { test } from "node:test";
import { formatPercent, parsePercent } from "./percent.ts";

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

test("parsePercent reads what formatPercent writes", () => {
  assert.equal(parsePercent("12.5%"), 0.125);
  assert.equal(parsePercent("50%"), 0.5);
  assert.equal(parsePercent("-25%"), -0.25);
  assert.equal(parsePercent("0.1%"), 0.001);
  assert.equal(parsePercent("7.3%"), 0.073);
  assert.equal(parsePercent(formatPercent(0.125)), 0.125);
});

test("parsePercent trims surrounding whitespace", () => {
  assert.equal(parsePercent("  12.5% "), 0.125);
});

test("parsePercent returns 0 for \"0%\" and never -0", () => {
  assert.equal(parsePercent("0%"), 0);
  assert.ok(Object.is(parsePercent("-0%"), 0));
});

test("parsePercent rejects other text", () => {
  for (const text of ["", "12.5", "%", "twelve%", "12.55%", "1,5%", "12.5 %", "1e3%"]) {
    assert.throws(() => parsePercent(text), SyntaxError, text);
  }
});
