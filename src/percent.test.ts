import assert from "node:assert/strict";
import { test } from "node:test";
import { formatPercent, parsePercent } from "./percent.ts";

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

test("parsePercent turns a percentage into a ratio", () => {
  assert.equal(parsePercent("12.5%"), 0.125);
  assert.equal(parsePercent("50%"), 0.5);
  assert.equal(parsePercent("0%"), 0);
  assert.equal(parsePercent("100%"), 1);
  assert.equal(parsePercent("-12.5%"), -0.125);
});

test("parsePercent ignores whitespace around the percentage", () => {
  assert.equal(parsePercent(" 12.5% "), 0.125);
});

test("parsePercent and formatPercent round trip", () => {
  assert.equal(formatPercent(parsePercent("12.5%")), "12.5%");
  assert.equal(formatPercent(parsePercent("0.5%")), "0.5%");
});

test("parsePercent rejects anything that is not a percentage", () => {
  for (const text of ["12.5", "abc%", "%", "1e3%", "12.5%%", "", "12.5 %"]) {
    assert.throws(() => parsePercent(text), SyntaxError, text);
  }
});
