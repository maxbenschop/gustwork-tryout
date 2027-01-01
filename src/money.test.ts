import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { applyDiscount, formatCents, parseAmount } from "./money.ts";

test("formatCents groups thousands and pads cents", () => {
  assert.equal(formatCents(123456), "1,234.56 USD");
  assert.equal(formatCents(5), "0.05 USD");
  assert.equal(formatCents(-1250, "EUR"), "-12.50 EUR");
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

test("applyDiscount rounds each line before they are summed", () => {
  const url = new URL("../testdata/discounts.json", import.meta.url);
  const cases: { items: number[]; percent: number; expected: number }[] = JSON.parse(
    readFileSync(url, "utf8"),
  );
  for (const { items, percent, expected } of cases) {
    const total = items.reduce((sum, cents) => sum + applyDiscount(cents, percent), 0);
    assert.equal(total, expected, `${percent}% off [${items.join(", ")}]`);
  }
});

test("applyDiscount never returns -0", () => {
  assert.equal(applyDiscount(-1, 100), 0);
});

test("applyDiscount rejects a bad percent or cents", () => {
  for (const percent of [-1, 100.01, 12.345, NaN]) {
    assert.throws(() => applyDiscount(100, percent), RangeError);
  }
  for (const cents of [1.5, 2 ** 53]) {
    assert.throws(() => applyDiscount(cents, 10), RangeError);
  }
});

test("applyDiscount keeps the largest safe integer exact at 0 percent", () => {
  assert.equal(applyDiscount(Number.MAX_SAFE_INTEGER, 0), Number.MAX_SAFE_INTEGER);
});
