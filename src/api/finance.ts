import { FinanceEntry } from "../types/finance";
import request from "./client";

const PATH = "/finance"
export const getFinance = (first_date: Date, last_date: Date): Promise<FinanceEntry[]> => {
    return request<FinanceEntry[]>(`${PATH}?first_date=${first_date}&last_date=${last_date}`)
}

export const createFinance = (entry: Omit<FinanceEntry, "id">): Promise<FinanceEntry> => {
    return request<FinanceEntry>(`${PATH}/create-finance-block`, {
        method: "POST",
        body: JSON.stringify(entry),
    })
}

export const updateFinance = (entry: FinanceEntry): Promise<FinanceEntry> => {
    return request<FinanceEntry>(`${PATH}/update-finance-block/${entry.id}`, {
        method: "PUT",
        body: JSON.stringify(entry),
    })
}

export const deleteFinance = (id: number): Promise<void> => {
    return request<void>(`${PATH}/delete-finance-block/${id}`, {
        method: "DELETE",
    })
}

export const getMoneyBalance = (): Promise<number> => {
    return request<number>(`${PATH}/money`)
}

export const updateMoneyBalance = (amount: number): Promise<number> => {
    return request<number>(`${PATH}/change-amount/{finance_id}`, {
        method: "PUT",
        body: JSON.stringify({ amount }),
    })
}

export const historyFinance = (): Promise<FinanceEntry[]> => {
    return request<FinanceEntry[]>(`${PATH}/history?first_date`)
}