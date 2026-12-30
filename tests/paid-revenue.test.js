import test from "node:test";
import assert from "node:assert/strict";
import { summarizeInvoices } from "../src/data.js";

test("a stale payment date cannot count an open invoice twice", () => {
  const invoice = { status: "outstanding", amount: 80, dueAt: "2026-06-01", paidAt: "2026-06-02" };
  const result = summarizeInvoices([invoice], new Date(2026, 5, 3));
  assert.deepEqual(result, {
    paidThisMonth: 0, outstanding: 80, overdue: 80, overdueCount: 1
  });
});
