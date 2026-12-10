import type { ChangeEvent } from "react";
import { FormInputClass } from "../../components/BlockForm/BlockForm";

interface AddFinanceFormFieldsProps {
  idPrefix: string;
  amount: string;
  onAmountChange: (amount: string) => void;
}

function AddFinanceFormFields({
  idPrefix,
  amount,
  onAmountChange,
}: AddFinanceFormFieldsProps) {
  const handleAmountChange = (event: ChangeEvent<HTMLInputElement>) => {
    onAmountChange(event.target.value);
  };

  return (
    <div className="flex flex-col gap-4">
      <input
        className={`${FormInputClass} bg-sidebar text-light min-w-0 flex-1`}
        type="number"
        id={`${idPrefix}-amount`}
        name={`${idPrefix}-amount`}
        value={amount}
        step={0.01}
        min={0}
        placeholder="0.00"
        onChange={handleAmountChange}
        required
      />
    </div>
  );
}

export default AddFinanceFormFields;
