import assert from "node:assert/strict";
import { test } from "node:test";
import { formatPercent, parsePercent } from "./percent.ts";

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

test("parsePercent reads a percentage into a ratio", () => {
  assert.equal(parsePercent("12.5%"), 0.125);
  assert.equal(parsePercent("33.3%"), 0.333);
  assert.equal(parsePercent("7%"), 0.07);
  assert.equal(parsePercent("0%"), 0);
  assert.equal(parsePercent("100%"), 1);
});

test("parsePercent keeps the sign and returns positive zero for -0%", () => {
  assert.equal(parsePercent("-25%"), -0.25);
  assert.equal(parsePercent("-0%"), 0);
});

test("parsePercent reads back what formatPercent writes", () => {
  for (const ratio of [0.125, 0.333, 0.5, -0.25]) {
    assert.equal(parsePercent(formatPercent(ratio)), ratio);
  }
});

test("parsePercent rejects anything that is not a percentage", () => {
  for (const text of [
    "12.5",
    "%",
    "",
    "twelve%",
    " 12.5%",
    "12.5 %",
    "1,234%",
    "1e3%",
    "12.%",
    ".5%",
    "12.5%%",
  ]) {
    assert.throws(() => parsePercent(text), SyntaxError, text);
  }
});
