import test from "node:test";
import assert from "node:assert/strict";
import { nextMidnightDelay } from "../src/day-refresh.js";

test("schedule the following local day across month end", () => {
  assert.equal(nextMidnightDelay(new Date(2026, 0, 31, 23, 59, 59, 990)), 10);
  assert.equal(nextMidnightDelay(new Date(2026, 0, 31, 23)), 3600000);
});
