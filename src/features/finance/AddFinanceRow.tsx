import { useState } from "react";
import type { FormEvent } from "react";
import BlockForm from "../../components/BlockForm/BlockForm";
import AddFinanceFormFields from "./AddFinanceFormFields";
import { parseAmount } from "./financeFormUtils";

interface AddFinanceRowProps {
  onClose: () => void;
  onSubmit: (amount: number) => void;
}

function AddFinanceRow({ onClose, onSubmit }: AddFinanceRowProps) {
  const [amount, setAmount] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const amountToAdd = parseAmount(amount);
    if (amountToAdd <= 0) return;

    onSubmit(amountToAdd);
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
