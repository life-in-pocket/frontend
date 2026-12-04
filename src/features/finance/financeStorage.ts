import type { FinanceEntry, FinanceType } from "../../types/finance";

const STORAGE_KEY = "pocket.finance.entries";

const FINANCE_TYPES: FinanceType[] = ["balance", "income", "outcome"];

function isFinanceEntry(value: unknown): value is FinanceEntry {
  if (typeof value !== "object" || value === null) return false;

  const entry = value as Partial<FinanceEntry>;

  return (
    typeof entry.id === "number" &&
    typeof entry.title === "string" &&
    typeof entry.amount === "number" &&
    typeof entry.type === "string" &&
    FINANCE_TYPES.includes(entry.type as FinanceType) &&
    typeof entry.startDate === "string" &&
    typeof entry.endDate === "string"
  );
}

export function loadFinanceEntries(): FinanceEntry[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];

    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter(isFinanceEntry) : [];
  } catch {
    return [];
  }
}

export function saveFinanceEntries(entries: FinanceEntry[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
  } catch {
    // Ignore storage errors such as private mode or a full quota.
  }
}
