import { useState } from "react";
import type { FormEvent } from "react";
import BlockForm from "../../components/BlockForm/BlockForm";
import AddFinanceFormFields from "./AddFinanceFormFields";
import { addAmountToEntry, parseAmount } from "./financeFormUtils";
import type { FinanceEntry, FinanceFormValues } from "../../types/finance";

interface AddFinanceRowProps {
  entry: FinanceEntry;
  onClose: () => void;
  onSubmit: (values: FinanceFormValues) => void;
}

function AddFinanceRow({ entry, onClose, onSubmit }: AddFinanceRowProps) {
  const [amount, setAmount] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const amountToAdd = parseAmount(amount);
    if (amountToAdd <= 0) return;

    onSubmit(addAmountToEntry(entry, amountToAdd));
    onClose();
  };

  return (
    <BlockForm
      onClose={onClose}
      onSubmit={handleSubmit}
      title="Add an expense or income"
      buttons
      buttonName="Cancel"
    >
      <AddFinanceFormFields
        idPrefix="finance-add"
        amount={amount}
        onAmountChange={setAmount}
      />
    </BlockForm>
  );
}

export default AddFinanceRow;
