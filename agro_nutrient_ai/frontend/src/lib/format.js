export const when = (date) =>
  new Date(date).toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" });

// How many times each result appears (test results are left out)
export function countBy(records, key) {
  const totals = {};
  records.filter((r) => !r.is_mock).forEach((r) => (totals[r[key]] = (totals[r[key]] || 0) + 1));
  return Object.entries(totals).map(([name, count]) => ({ name, count })).sort((a, b) => b.count - a.count);
}
