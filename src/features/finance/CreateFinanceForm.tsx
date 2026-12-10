import { useState } from "react";
import type { FormEvent } from "react";
import BlockForm, { FormInputClass } from "../../components/BlockForm/BlockForm";
import { parseAmount } from "./financeFormUtils";
import type { FinanceDraft } from "../../types/finance";

interface CreateFinanceFormProps {
  onCreate: (values: FinanceDraft) => void;
  onClose: () => void;
}

function CreateFinanceForm({ onCreate, onClose }: CreateFinanceFormProps) {
  const [title, setTitle] = useState("New Entry");
  const [amount, setAmount] = useState("0");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onCreate({
      title: title.trim() || "Untitled",
      amount: parseAmount(amount),
    });
    onClose();
  };

  return (
    <BlockForm
      onClose={onClose}
      onSubmit={handleSubmit}
      title="Create New Entry"
      buttons
      buttonName="Cancel"
    >
      <div className="flex items-center gap-2">
        <label htmlFor="finance-create-title" className="w-40 shrink-0">
          Title:
        </label>
        <input
          className={`${FormInputClass} min-w-0 flex-1`}
          type="text"
          id="finance-create-title"
          name="finance-create-title"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          required
        />
      </div>

      <div className="flex items-center gap-2">
        <label htmlFor="finance-create-amount" className="w-40 shrink-0">
          Amount:
        </label>
        <input
          className={`${FormInputClass} min-w-0 flex-1`}
          type="number"
          id="finance-create-amount"
          name="finance-create-amount"
          value={amount}
          step={0.01}
          min={0}
          onChange={(event) => setAmount(event.target.value)}
          required
        />
      </div>
    </BlockForm>
  );
}

export default CreateFinanceForm;
