import { useEffect, useRef, useState } from "react";
import TypeOfFinancePicker from "../../components/TypeOfFinancePicker/TypeOfFinancePicker";
import FinanceMonthPicker from "./FinanceMonthPicker";
import FinanceBlock from "./FinanceBlock";
import CreateFinance from "./CreateFinance";
import { formatDate } from "../../utils/formatDate";
import { getFinance, createFinance, updateFinance, deleteFinance } from "../../api/finance";
import type {
  FinanceDraft,
  FinanceEntry,
  FinanceFormValues,
  FinanceType,
} from "../../types/finance";

const SECTION_LABELS: Record<FinanceType, string> = {
  balance: "Balance",
  income: "Income",
  outcome: "Outcome",
};

interface DateRange {
  firstDate: string;
  lastDate: string;
}

const moneyFormatter = new Intl.NumberFormat("uk-UA", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

interface FinanceSectionProps {
  isEditing: boolean;
}

function FinanceSection({ isEditing }: FinanceSectionProps) {
  const [total, setTotal] = useState(0);
  const [pickerType, setPickerType] = useState<FinanceType>("outcome");
  const [range, setRange] = useState<DateRange | null>(null);
  const [entries, setEntries] = useState<FinanceEntry[]>([]);
  const nextId = useRef(
    entries.reduce((maxId, entry) => Math.max(maxId, entry.id), 0) + 1,
  );

  useEffect(() => {
    getFinance(new Date(range?.firstDate ?? 0), new Date(range?.lastDate ?? 0))
      .then((fetchedEntries) => {
        setEntries(fetchedEntries);
        nextId.current =
          fetchedEntries.reduce((maxId, entry) => Math.max(maxId, entry.id), 0) + 1;
      })
      .catch((error) => {
        console.error("Error fetching finance entries:", error);
      });
  }, [entries, range]);

  
  const visibleEntries = entries.filter((entry) => {
    if (entry.type !== pickerType) return false;
    if (!range) return true;

    return entry.startDate <= range.lastDate && entry.endDate >= range.firstDate;
  });

  useEffect(() => {
    const newTotal = visibleEntries.reduce((sum, entry) => sum + entry.amount, 0);
    setTotal(newTotal);
  }, [visibleEntries]);

  const handleDateChange = (firstDate: Date, lastDate: Date) => {
    setRange({
      firstDate: formatDate(firstDate),
      lastDate: formatDate(lastDate),
    });
  };

  const handleCreate = (values: FinanceDraft) => {
    const today = formatDate(new Date());

    setEntries((previous) => [
      ...previous,
      {
        id: nextId.current++,
        ...values,
        type: pickerType,
        startDate: range?.firstDate ?? today,
        endDate: range?.lastDate ?? today,
      },
    ]);
  };

  const handleUpdate = (id: number, values: FinanceFormValues) => {
    setEntries((previous) =>
      previous.map((entry) => (entry.id === id ? { ...entry, ...values } : entry)),
    );
    setPickerType(values.type);
  };

  const handleDelete = (id: number) => {
    setEntries((previous) => previous.filter((entry) => entry.id !== id));
  };

  const sectionLabel = SECTION_LABELS[pickerType];

  return (
    <div className="flex flex-col gap-6 px-8 pb-8">
      <header className="flex flex-col items-center gap-2 text-xl font-semibold">
        <TypeOfFinancePicker value={pickerType} onChange={setPickerType} />
        <FinanceMonthPicker onSave={handleDateChange} />
      </header>

      <section aria-labelledby="finance-section-title" className="flex flex-col gap-4">
        <h2
          id="finance-section-title"
          className="text-center text-[2.5rem] font-bold text-second-accent"
        >
          {moneyFormatter.format(total)}
        </h2>

        {visibleEntries.length === 0 && (
          <p className="text-center italic text-primary">
            {range
              ? `No ${sectionLabel.toLowerCase()} entries for ${range.firstDate} — ${range.lastDate}.`
              : `No ${sectionLabel.toLowerCase()} entries yet.`}
            {isEditing ? " Click the plus card to add one." : ""}
          </p>
        )}

        <div className="grid grid-cols-[repeat(auto-fill,minmax(20rem,1fr))] auto-rows-55 items-start gap-6">
          {visibleEntries.map((entry) => (
            <FinanceBlock
              key={entry.id}
              entry={entry}
              isEditing={isEditing}
              onUpdate={handleUpdate}
              onDelete={() => handleDelete(entry.id)}
            />
          ))}

          <CreateFinance onCreate={handleCreate} isEditing={isEditing} />
        </div>
      </section>
    </div>
  );
}

export default FinanceSection;
