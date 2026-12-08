import { useEffect, useState } from "react";
import TypeOfFinancePicker from "../../components/TypeOfFinancePicker/TypeOfFinancePicker";
import FinanceMonthPicker from "./FinanceMonthPicker";
import FinanceBlock from "./FinanceBlock";
import CreateFinance from "./CreateFinance";
import { formatDate } from "../../utils/formatDate";
import {
  getFinance,
  createFinance,
  updateFinance,
  deleteFinance,
  getMoneyBalance,
  updateMoneyBalance,
} from "../../api/finance";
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

  useEffect(() => {
    if (!range) return;

    let isCancelled = false;

    getFinance(range.firstDate, range.lastDate)
      .then((fetchedEntries) => {
        if (!isCancelled) setEntries(fetchedEntries);
      })
      .catch((error) => {
        console.error("Error fetching finance entries:", error);
      });

    return () => {
      isCancelled = true;
    };
  }, [range]);

  const visibleEntries = entries.filter((entry) => {
    if (entry.type !== pickerType) return false;
    if (!range) return true;

    return entry.startDate <= range.lastDate && entry.endDate >= range.firstDate;
  });

  useEffect(() => {
    getMoneyBalance()
      .then(money => setTotal(money))
      .catch((error) => {
        console.error("Error fetching finance entries:", error);
      });
    
  }, [entries]);

  const handleDateChange = (firstDate: Date, lastDate: Date) => {
    setRange({
      firstDate: formatDate(firstDate),
      lastDate: formatDate(lastDate),
    });
  };

  const handleCreate = (values: FinanceDraft) => {
    const today = formatDate(new Date());

    createFinance({ ...values, type: pickerType, startDate: range?.firstDate ?? today, endDate: range?.lastDate ?? today })
      .then((newFinance) => {
        setEntries((previous) => [
          ...previous,
          newFinance
        ]);
      })
      .catch((err) => console.error(err))
  };

  const handleUpdate = (id: number, values: FinanceFormValues) => {
    updateFinance(id, values)
      .then((updatedFinance) => {
        setEntries((previous) =>
          previous.map((entry) => (entry.id === id ? updatedFinance : entry)),
        );
        setPickerType(values.type);
      })
      .catch((err) => console.error(err));
  };

  const handleAddAmount = (entry: FinanceEntry, amount: number) => {
    const today = formatDate(new Date());
    const currentDate =
      today >= entry.startDate && today <= entry.endDate ? today : entry.startDate;

    updateMoneyBalance(entry.id, amount, currentDate)
      .then((updatedFinance) => {
        setEntries((previous) =>
          previous.map((item) => (item.id === entry.id ? updatedFinance : item)),
        );
      })
      .catch((err) => console.error(err));
  };

  const handleDelete = (id: number) => {
    deleteFinance(id)
      .then(() => {   
        setEntries((previous) => previous.filter((entry) => entry.id !== id));
      })
      .catch((err) => console.error(err))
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
              onAddAmount={handleAddAmount}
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
