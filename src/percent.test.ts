import assert from "node:assert/strict";
import { test } from "node:test";
import { formatPercent, parsePercent } from "./percent.ts";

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

test("parsePercent reads what formatPercent writes", () => {
  assert.equal(parsePercent("12.5%"), 0.125);
  assert.equal(parsePercent("50%"), 0.5);
  assert.equal(parsePercent("-25%"), -0.25);
  assert.equal(parsePercent("0%"), 0);
  assert.equal(parsePercent("  7%  "), 0.07);
});

test("parsePercent rejects other text", () => {
  for (const text of ["0.125", "12.25%", "+5%", "1,000%", "", "%", "twelve%", "NaN%", "1e3%"]) {
    assert.throws(() => parsePercent(text), SyntaxError, text);
  }
});

test("formatPercent and parsePercent round-trip", () => {
  for (const ratio of [0.125, 0.5, -0.25, 0, 1]) {
    assert.deepEqual(parsePercent(formatPercent(ratio)), ratio);
  }
});
