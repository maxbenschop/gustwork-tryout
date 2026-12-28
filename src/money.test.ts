import assert from "node:assert/strict";
import { test } from "node:test";
import { DEFAULT_CURRENCY, formatCents, parseAmount } from "./money.ts";

test("formatCents groups thousands and pads cents", () => {
  assert.equal(formatCents(123456), "1,234.56 EUR");
  assert.equal(formatCents(5), "0.05 EUR");
  assert.equal(formatCents(-1250, "USD"), "-12.50 USD");
});

test("formatCents defaults to DEFAULT_CURRENCY", () => {
  assert.equal(DEFAULT_CURRENCY, "EUR");
  assert.equal(formatCents(123456), `1,234.56 ${DEFAULT_CURRENCY}`);
});

test("formatCents rejects fractions of a cent", () => {
  assert.throws(() => formatCents(1.5), RangeError);
});

test("parseAmount reads what formatCents writes", () => {
  assert.equal(parseAmount("1,234.56"), 123456);
  assert.equal(parseAmount("12"), 1200);
  assert.equal(parseAmount("-0.5"), -50);
});

test("parseAmount rejects other text", () => {
  assert.throws(() => parseAmount("twelve"), SyntaxError);
});
