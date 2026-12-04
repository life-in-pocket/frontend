export type FinanceType = "balance" | "income" | "outcome";

export interface FinanceEntry {
  id: number;
  title: string;
  amount: number;
  type: FinanceType;
  startDate: string;
  endDate: string;
}
