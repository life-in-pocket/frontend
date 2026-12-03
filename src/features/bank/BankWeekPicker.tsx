import { useState } from "react";

type Range = { start: Date; end: Date };

const getMonthRange = (date: Date): Range => ({
    start: new Date(date.getFullYear(), date.getMonth(), 1),
    end: new Date(date.getFullYear(), date.getMonth() + 1, 0),
});

const shiftMonth = (range: Range, delta: number): Range =>
    getMonthRange(new Date(range.start.getFullYear(), range.start.getMonth() + delta, 1));

const formatDate = (d: Date) =>
    d.toLocaleDateString("uk-UA", { day: "2-digit", month: "2-digit", year: "numeric" });

function BankWeekPicker({ onSave }: { onSave: (startdate: Date, enddate: Date) => void }) {
    const [range, setRange] = useState<Range>(() => getMonthRange(new Date()));

    const update = (next: Range) => {
        setRange(next);
        onSave(next.start, next.end);
    };

    const dateBefore = () => update(shiftMonth(range, -1));
    const dateAfter = () => update(shiftMonth(range, +1));

    return (
        <>
            <div className="inline-flex justify-center items-center gap-1 p-2 rounded-3xl bg-second-accent">
                <svg onClick={dateBefore} className="cursor-pointer" width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M15 18L9 12L15 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                <span className="font-semibold">
                    {formatDate(range.start)} – {formatDate(range.end)}
                </span>
                <svg onClick={dateAfter} className="cursor-pointer" width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M9 6L15 12L9 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
            </div>
        </>
    );
}

export default BankWeekPicker;