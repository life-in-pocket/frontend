import TabPicker from "../TabPicker/TabPicker";
import type { PickerType } from "../../types/period";

const OPTIONS: { value: PickerType; label: string }[] = [
  { value: "week", label: "Week" },
  { value: "month", label: "Month" },
  { value: "year", label: "Year" },
];

interface TypeOfDatePickerProps {
  value: PickerType;
  onChange: (type: PickerType) => void;
}

function TypeOfDatePicker({ value, onChange }: TypeOfDatePickerProps) {
  return (
    <TabPicker
      ariaLabel="Statistics period"
      value={value}
      options={OPTIONS}
      onChange={onChange}
    />
  );
}

export default TypeOfDatePicker;
