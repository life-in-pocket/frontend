import type { History } from "../../types/history";
import { formatIsoDate } from "../../utils/formatDate";

const TYPE_LABELS: Record<string, string> = {
  income: "Income",
  outcome: "Outcome",
};

const TYPE_BADGE_CLASS: Record<string, string> = {
  income: "bg-accept/20 text-accept",
  outcome: "bg-reject/20 text-reject",
};

const TYPE_AMOUNT_CLASS: Record<string, string> = {
  income: "text-accept",
  outcome: "text-reject",
};

const TYPE_SIGN: Record<string, string> = {
  income: "+",
  outcome: "−",
};

const amountFormatter = new Intl.NumberFormat("uk-UA", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

interface HistoryRowProps {
  historyRow: History;
}

function HistoryRow({ historyRow }: HistoryRowProps) {
  const type = historyRow.typeOfFinance;
  const label = TYPE_LABELS[type] ?? type;
  const badgeClass = TYPE_BADGE_CLASS[type] ?? "bg-second-accent/20 text-second-accent";
  const amountClass = TYPE_AMOUNT_CLASS[type] ?? "text-light";
  const sign = TYPE_SIGN[type] ?? "";

  return (
    <article className="flex items-center justify-between gap-4 rounded-2xl bg-sidebar px-6 py-4">
      <div className="flex min-w-0 flex-col gap-1">
        <span className={`w-fit rounded-full px-3 py-1 text-sm font-semibold ${badgeClass}`}>
          {label}
        </span>
        <p className="truncate text-xl font-semibold text-light">{historyRow.name}</p>
        <p className="text-sm text-primary">{formatIsoDate(historyRow.date)}</p>
      </div>

      <p className={`shrink-0 text-2xl font-bold ${amountClass}`}>
        {sign}
        {amountFormatter.format(Math.abs(historyRow.amount))}
      </p>
    </article>
  );
}

export default HistoryRow;
