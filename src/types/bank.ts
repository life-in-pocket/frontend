import type { BankType } from "../components/TypeOfBankPicker/TypeOfBankPicker";

export interface Bank {
    id: number;
    title: string;
    amount: number;
    type: BankType
    startDate: string;
    endDate: string;
}