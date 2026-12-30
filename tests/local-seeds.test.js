import test from "node:test";
import assert from "node:assert/strict";
import { dateFromToday } from "../src/data.js";

test("seed offsets follow the local year boundary in UTC+14", () => {
  const previous = process.env.TZ;
  try {
    process.env.TZ = "Pacific/Kiritimati";
    const today = new Date(2026, 11, 31);
    assert.equal(dateFromToday(1, today), "2027-01-01");
    assert.equal(dateFromToday(-1, today), "2026-12-30");
    assert.equal(today.getDate(), 31);
  } finally {
    if (previous === undefined) delete process.env.TZ;
    else process.env.TZ = previous;
  }
});
