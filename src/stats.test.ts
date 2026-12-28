import assert from "node:assert/strict";
import { test } from "node:test";
import { largest } from "./stats.ts";

test("largest finds the largest number", () => {
  assert.equal(largest([1, 3, 2]), 3);
});
