import test from "node:test";
import assert from "node:assert/strict";
import { weekendDeadlines } from "../src/weekends.js";

test("show only upcoming unpaid weekend dates, including today", () => {
  const invoices = [
    { dueAt: "2026-01-04" }, { dueAt: "2026-01-05" },
    { dueAt: "2026-01-03" }, { dueAt: "2025-12-28" },
    { dueAt: "2026-01-10", status: "paid" }
  ];
  const result = weekendDeadlines(invoices, new Date(2026, 0, 3, 19));
  assert.deepEqual(result.map(row => row.dueAt), ["2026-01-03", "2026-01-04"]);
});
