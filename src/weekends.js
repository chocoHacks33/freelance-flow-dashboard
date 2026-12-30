export function weekendDeadlines(invoices, today = new Date()) {
  const start = new Date(today);
  start.setHours(0, 0, 0, 0);
  return invoices.filter(({ dueAt, status }) => {
    const due = new Date(`${dueAt}T12:00:00`);
    return status !== "paid" && due >= start && [0, 6].includes(due.getDay());
  }).sort((a, b) => a.dueAt.localeCompare(b.dueAt));
}
