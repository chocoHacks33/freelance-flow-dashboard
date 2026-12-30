import test from "node:test";
import assert from "node:assert/strict";
import { formatCurrency } from "../src/currency.js";

test("display cents without padding whole dollars", () => {
  assert.equal(formatCurrency(0.49), "$0.49");
  assert.equal(formatCurrency(1250), "$1,250");
  assert.equal(formatCurrency(1250.75), "$1,250.75");
});
