import { useState } from "react";
import TypeOfFinancePicker from "../../components/TypeOfFinancePicker/TypeOfFinancePicker";
import type { FinanceType } from "../../types/finance";
import FinanceMonthPicker from "./FinanceMonthPicker";
import { formatDate } from "../../utils/formatDate";
import type { FinanceEntry } from "../../types/finance";

const SECTION_LABELS: Record<FinanceType, string> = {
  balance: "Balance",
  income: "Income",
  outcome: "Outcome",
};

interface DateRange {
  firstDate: string;
  lastDate: string;
}

function FinanceSection() {
  const [pickerType, setPickerType] = useState<FinanceType>("outcome");
  const [range, setRange] = useState<DateRange | null>(null);
  const [entries] = useState<FinanceEntry[]>([]);

  const handleDateChange = (firstDate: Date, lastDate: Date) => {
    setRange({
      firstDate: formatDate(firstDate),
      lastDate: formatDate(lastDate),
    });
  };

  const visibleEntries = entries.filter((entry) => entry.type === pickerType);
  const sectionLabel = SECTION_LABELS[pickerType];

  return (
    <div className="flex flex-col gap-6 px-8 pb-8">
      <header className="flex flex-col items-center gap-2 text-xl font-semibold">
        <TypeOfFinancePicker value={pickerType} onChange={setPickerType} />
        <FinanceMonthPicker onSave={handleDateChange} />
      </header>

      <section aria-labelledby="finance-section-title" className="flex flex-col gap-4">
        <h2 id="finance-section-title" className="text-[2rem] font-semibold">
          {sectionLabel}
        </h2>

        {visibleEntries.length === 0 ? (
          <p className="italic text-primary">
            {range
              ? `No ${sectionLabel.toLowerCase()} entries for ${range.firstDate} — ${range.lastDate}.`
              : `No ${sectionLabel.toLowerCase()} entries yet.`}
          </p>
        ) : (
          <ul className="flex flex-col gap-4">
            {visibleEntries.map((entry) => (
              <li
                key={entry.id}
                className="flex items-center justify-between rounded-2xl border-4 border-accent bg-sidebar p-4"
              >
                <span>{entry.title}</span>
                <span>{entry.amount}</span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}

export default FinanceSection;
