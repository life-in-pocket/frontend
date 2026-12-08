import { useState } from "react";
import CardShell from "../../components/Card/CardShell";
import CardBody from "../../components/Card/CardBody";
import CardHeader from "../../components/Card/CardHeader";
import EditFinanceForm from "./EditFinanceForm";
import { formatIsoDate } from "../../utils/formatDate";
import type { FinanceEntry, FinanceFormValues, FinanceType } from "../../types/finance";
import AddFinanceRow from "./AddFinanceRow";

const TYPE_LABELS: Record<FinanceType, string> = {
  balance: "Balance",
  income: "Income",
  outcome: "Outcome",
};

const TYPE_BADGE_CLASS: Record<FinanceType, string> = {
  balance: "bg-second-accent/20 text-second-accent",
  income: "bg-accept/20 text-accept",
  outcome: "bg-reject/20 text-reject",
};

const TYPE_AMOUNT_CLASS: Record<FinanceType, string> = {
  balance: "text-light",
  income: "text-accept",
  outcome: "text-reject",
};

const TYPE_SIGN: Record<FinanceType, string> = {
  balance: "",
  income: "+",
  outcome: "−",
};

const amountFormatter = new Intl.NumberFormat("uk-UA", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

interface FinanceBlockProps {
  entry: FinanceEntry;
  isEditing: boolean;
  onUpdate: (id: number, values: FinanceFormValues) => void;
  onAddAmount: (entry: FinanceEntry, amount: number) => void;
  onDelete: () => void;
}

function FinanceBlock({
  entry,
  isEditing,
  onUpdate,
  onAddAmount,
  onDelete,
}: FinanceBlockProps) {
  const [isFormOpen, setIsFormOpen] = useState(false);

  const handleSave = (values: FinanceFormValues) => {
    onUpdate(entry.id, values);
  };

  return (
    <div>
      <CardShell onFormOpen={() => setIsFormOpen(true)} variant="block">
        <CardBody>
          <div className="flex items-start justify-between gap-3">
            <CardHeader title={entry.title} className="text-[2rem] font-semibold" />
            <span
              className={`shrink-0 rounded-full px-3 py-1 text-sm font-semibold ${TYPE_BADGE_CLASS[entry.type]}`}
            >
              {TYPE_LABELS[entry.type]}
            </span>
          </div>

          <p className={`text-3xl font-bold ${TYPE_AMOUNT_CLASS[entry.type]}`}>
            {TYPE_SIGN[entry.type]}
            {amountFormatter.format(entry.amount)}
          </p>

          <p className="text-base text-light/70">
            {formatIsoDate(entry.startDate)} — {formatIsoDate(entry.endDate)}
          </p>
        </CardBody>
      </CardShell>

      {isEditing && isFormOpen && (
        <EditFinanceForm
          entry={entry}
          onClose={() => setIsFormOpen(false)}
          onDelete={onDelete}
          onSave={handleSave}
        />
      )}

      {!isEditing && isFormOpen && (
        <AddFinanceRow
          onClose={() => setIsFormOpen(false)}
          onSubmit={(amount) => onAddAmount(entry, amount)}
        />
      )}
    </div>
  );
}

export default FinanceBlock;
