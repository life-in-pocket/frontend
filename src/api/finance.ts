import type { FinanceEntry, FinanceFormValues, FinanceType } from "../types/finance";
import type { History } from "../types/history";
import request from "./client";

interface ApiFinance {
    id: number;
    title: string;
    amount: number;
    finance_type: string;
    start_date: string;
    end_date: string;
}

interface ApiHistoryRow {
    id: number;
    title: string;
    amount: number;
    finance_type: string;
    current_date: string;
}

const PATH = "/finance";

const toFinanceEntry = (entry: ApiFinance): FinanceEntry => ({
    id: entry.id,
    title: entry.title,
    amount: entry.amount,
    type: entry.finance_type as FinanceType,
    startDate: entry.start_date,
    endDate: entry.end_date,
});

const toFinancePayload = (values: FinanceFormValues) => ({
    title: values.title,
    amount: values.amount,
    finance_type: values.type,
    start_date: values.startDate,
    end_date: values.endDate,
});

export const getFinance = async (
    firstDate: string,
    lastDate: string,
): Promise<FinanceEntry[]> => {
    const entries = await request<ApiFinance[]>(
        `${PATH}/?first_date=${encodeURIComponent(firstDate)}&last_date=${encodeURIComponent(lastDate)}`,
    );
    return entries.map(toFinanceEntry);
};

export const createFinance = async (entry: FinanceFormValues): Promise<FinanceEntry> => {
    const created = await request<ApiFinance>(`${PATH}/create-finance-block`, {
        method: "POST",
        body: JSON.stringify(toFinancePayload(entry)),
    });
    return toFinanceEntry(created);
};

export const updateFinance = async (
    id: number,
    entry: FinanceFormValues,
): Promise<FinanceEntry> => {
    const updated = await request<ApiFinance>(`${PATH}/update-finance-block/${id}`, {
        method: "PUT",
        body: JSON.stringify(toFinancePayload(entry)),
    });
    return toFinanceEntry(updated);
};

export const deleteFinance = (id: number): Promise<void> => {
    return request<void>(`${PATH}/delete-finance-block/${id}`, {
        method: "DELETE",
    });
};

export const getMoneyBalance = (): Promise<number> => {
    return request<number>(`${PATH}/money`);
};

export const updateMoneyBalance = async (
    id: number,
    amount: number,
    currentDate: string,
): Promise<FinanceEntry> => {
    const updated = await request<ApiFinance>(
        `${PATH}/change-amount/${id}?current_date=${encodeURIComponent(currentDate)}`,
        {
            method: "PATCH",
            body: JSON.stringify({ amount }),
        },
    );
    return toFinanceEntry(updated);
};

export const historyFinance = async (currentDate?: string): Promise<History[]> => {
    const query = currentDate ? `?current_date=${encodeURIComponent(currentDate)}` : "";
    const rows = await request<ApiHistoryRow[]>(`${PATH}/history${query}`);
    return rows.map((row) => ({
        id: row.id,
        typeOfFinance: row.finance_type,
        name: row.title,
        amount: row.amount,
        date: row.current_date,
    }));
};
