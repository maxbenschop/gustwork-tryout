import assert from "node:assert/strict";
import { test } from "node:test";
import { formatDuration } from "./duration.ts";

test("formatDuration matches the examples", () => {
  assert.equal(formatDuration(12000), "12s");
  assert.equal(formatDuration(185000), "3m 05s");
  assert.equal(formatDuration(3720000), "1h 02m");
});

test("formatDuration handles zero and sub-second values", () => {
  assert.equal(formatDuration(0), "0s");
  assert.equal(formatDuration(999), "0s");
  assert.equal(formatDuration(1000), "1s");
});

test("formatDuration switches from seconds to minutes at 60s", () => {
  assert.equal(formatDuration(59999), "59s");
  assert.equal(formatDuration(60000), "1m 00s");
  assert.equal(formatDuration(61000), "1m 01s");
});

test("formatDuration switches from minutes to hours at 60m", () => {
  assert.equal(formatDuration(3599999), "59m 59s");
  assert.equal(formatDuration(3600000), "1h 00m");
  assert.equal(formatDuration(3660000), "1h 01m");
});

test("formatDuration keeps counting hours past a day", () => {
  assert.equal(formatDuration(86400000), "24h 00m");
  assert.equal(formatDuration((100 * 3600 + 5 * 60) * 1000), "100h 05m");
});

test("formatDuration pads seconds and minutes only where they follow a larger unit", () => {
  assert.equal(formatDuration(65000), "1m 05s");
  assert.equal(formatDuration(9000), "9s");
  assert.equal(formatDuration(600000), "10m 00s");
});

test("formatDuration truncates instead of rounding", () => {
  assert.equal(formatDuration(1999), "1s");
  assert.equal(formatDuration(59999.9), "59s");
});

test("formatDuration rejects negative, NaN and infinite values", () => {
  assert.throws(() => formatDuration(-1), RangeError);
  assert.throws(() => formatDuration(NaN), RangeError);
  assert.throws(() => formatDuration(Infinity), RangeError);
});
