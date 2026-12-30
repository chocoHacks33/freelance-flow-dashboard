import test from "node:test";
import assert from "node:assert/strict";
import { getInvoiceStatus } from "../src/data.js";

test("the full final second belongs to the due day", () => {
  const invoice = { status: "outstanding", dueAt: "2026-12-31" };
  assert.equal(getInvoiceStatus(invoice, new Date(2026, 11, 31, 23, 59, 59, 999)), "outstanding");
  assert.equal(getInvoiceStatus(invoice, new Date(2027, 0, 1)), "overdue");
});
