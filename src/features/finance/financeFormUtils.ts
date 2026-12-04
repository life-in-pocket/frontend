import type { FinanceEntry, FinanceFormValues, FinanceType } from "../../types/finance";

export interface FinanceFormState {
  title: string;
  amount: string;
  type: FinanceType;
  startDate: string;
  endDate: string;
}

export function parseAmount(value: string): number {
  const parsed = Number.parseFloat(value);
  return Number.isNaN(parsed) ? 0 : Math.max(0, parsed);
}

function normalizeEndDate(startDate: string, endDate: string): string {
  return endDate < startDate ? startDate : endDate;
}

export function toFinanceValues(state: FinanceFormState): FinanceFormValues {
  return {
    title: state.title.trim() || "Untitled",
    amount: parseAmount(state.amount),
    type: state.type,
    startDate: state.startDate,
    endDate: normalizeEndDate(state.startDate, state.endDate),
  };
}

export function addAmountToEntry(
  entry: FinanceEntry,
  amountToAdd: number,
): FinanceFormValues {
  return {
    title: entry.title,
    amount: entry.amount + Math.max(0, amountToAdd),
    type: entry.type,
    startDate: entry.startDate,
    endDate: entry.endDate,
  };
}
