export interface CardFormValues {
    title: string;
    current: number;
    target: number;
    image?: string;
    isActive?: boolean;
}

export function parseNumber(value: string, fallback: number) {
    const parsed = Number.parseFloat(value);
    return Number.isNaN(parsed) ? fallback : parsed;
}

export function clamp(value: number, min: number, max?: number) {
    const withMin = Math.max(min, value);
    return max === undefined ? withMin : Math.min(max, withMin);
}
