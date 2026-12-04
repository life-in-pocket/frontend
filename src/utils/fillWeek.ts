import { formatDate } from "./formatDate";

export function fillWeek(
  records: { date: string; time: number }[],
  firstDate: string,
  lastDate: string,
) {
  const byDate = new Map(records.map((record) => [record.date, record.time]));

  const result = [];
  const current = new Date(firstDate);
  const end = new Date(lastDate);

  while (current <= end) {
    const dateStr = formatDate(current);
    result.push({
      date: dateStr,
      time: byDate.get(dateStr) ?? 0,
    });
    current.setDate(current.getDate() + 1);
  }

  return result;
}
