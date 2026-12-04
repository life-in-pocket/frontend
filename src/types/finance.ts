export type FinanceType = "balance" | "income" | "outcome";

export interface FinanceEntry {
  id: number;
  title: string;
  amount: number;
  type: FinanceType;
  startDate: string;
  endDate: string;
}

export interface FinanceFormValues {
  title: string;
  amount: number;
  type: FinanceType;
  startDate: string;
  endDate: string;
}

export type FinanceDraft = Pick<FinanceFormValues, "title" | "amount">;
