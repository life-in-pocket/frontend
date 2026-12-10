import { useState } from "react";
import type { FormEvent } from "react";
import BlockForm from "../../components/BlockForm/BlockForm";
import FinanceFormFields from "./FinanceFormFields";
import { toFinanceValues } from "./financeFormUtils";
import type { FinanceFormState } from "./financeFormUtils";
import type { FinanceEntry, FinanceFormValues } from "../../types/finance";

interface EditFinanceFormProps {
  entry: FinanceEntry;
  onSave: (values: FinanceFormValues) => void;
  onDelete: () => void;
  onClose: () => void;
}

function EditFinanceForm({ entry, onSave, onDelete, onClose }: EditFinanceFormProps) {
  const [values, setValues] = useState<FinanceFormState>({
    title: entry.title,
    amount: String(Math.abs(entry.amount)),
    type: entry.type,
    startDate: entry.startDate,
    endDate: entry.endDate,
  });

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSave(toFinanceValues(values));
    onClose();
  };

  const handleDelete = () => {
    onDelete();
    onClose();
  };

  return (
    <BlockForm
      onClose={onClose}
      onSubmit={handleSubmit}
      onDelete={handleDelete}
      title="Edit Entry"
      buttons
      buttonName="Delete"
    >
      <FinanceFormFields idPrefix="finance-edit" values={values} onChange={setValues} />
    </BlockForm>
  );
}

export default EditFinanceForm;
