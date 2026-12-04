import type { ReactNode } from "react";
import { FormInputClass } from "../../components/BlockForm/BlockForm";
import type { FinanceType } from "../../types/finance";
import type { FinanceFormState } from "./financeFormUtils";

const TYPE_OPTIONS: { value: FinanceType; label: string }[] = [
  { value: "balance", label: "Balance" },
  { value: "income", label: "Income" },
  { value: "outcome", label: "Outcome" },
];

interface FormRowProps {
  htmlFor: string;
  label: string;
  children: ReactNode;
}

function FormRow({ htmlFor, label, children }: FormRowProps) {
  return (
    <div className="flex items-center gap-2">
      <label htmlFor={htmlFor} className="w-40 shrink-0">
        {label}
      </label>
      {children}
    </div>
  );
}

interface FinanceFormFieldsProps {
  idPrefix: string;
  values: FinanceFormState;
  onChange: (values: FinanceFormState) => void;
}

function FinanceFormFields({ idPrefix, values, onChange }: FinanceFormFieldsProps) {
  return (
    <div className="flex flex-col gap-3">
      <FormRow htmlFor={`${idPrefix}-title`} label="Title:">
        <input
          className={`${FormInputClass} min-w-0 flex-1`}
          type="text"
          id={`${idPrefix}-title`}
          name={`${idPrefix}-title`}
          value={values.title}
          onChange={(event) => onChange({ ...values, title: event.target.value })}
          required
        />
      </FormRow>

      <FormRow htmlFor={`${idPrefix}-amount`} label="Amount:">
        <input
          className={`${FormInputClass} min-w-0 flex-1`}
          type="number"
          id={`${idPrefix}-amount`}
          name={`${idPrefix}-amount`}
          value={values.amount}
          step={0.01}
          min={0}
          onChange={(event) => onChange({ ...values, amount: event.target.value })}
          required
        />
      </FormRow>
    </div>
  );
}

export default FinanceFormFields;
