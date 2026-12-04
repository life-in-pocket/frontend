import TabPicker from "../TabPicker/TabPicker";
import type { FinanceType } from "../../types/finance";

const OPTIONS: { value: FinanceType; label: string }[] = [
  { value: "balance", label: "Balance" },
  { value: "income", label: "Income" },
  { value: "outcome", label: "Outcome" },
];

interface TypeOfFinancePickerProps {
  value: FinanceType;
  onChange: (type: FinanceType) => void;
}

function TypeOfFinancePicker({ value, onChange }: TypeOfFinancePickerProps) {
  return (
    <TabPicker
      ariaLabel="Finance type"
      value={value}
      options={OPTIONS}
      onChange={onChange}
    />
  );
}

export default TypeOfFinancePicker;
