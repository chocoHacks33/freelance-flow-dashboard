import test from "node:test";
import assert from "node:assert/strict";
import { daysOverdue } from "../src/data.js";

test("spring forward still counts two calendar days", () => {
  const previous = process.env.TZ;
  try {
    process.env.TZ = "America/New_York";
    const invoice = { dueAt: "2026-03-07", status: "outstanding" };
    assert.equal(daysOverdue(invoice, new Date("2026-03-09T09:00:00")), 2);
  } finally {
    if (previous === undefined) delete process.env.TZ;
    else process.env.TZ = previous;
  }
});
