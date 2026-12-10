import TabPicker from "../TabPicker/TabPicker";
import type { BlockType } from "../../types/blockType";

const OPTIONS: { value: BlockType; label: string }[] = [
  { value: "tasks", label: "Tasks" },
  { value: "books", label: "Books" },
  { value: "finance", label: "Finance" },
  { value: "history", label: "History" },
  { value: "statistics", label: "Statistics" },
];

interface BlockTypePickerProps {
  value: BlockType;
  onChange: (type: BlockType) => void;
}

function BlockTypePicker({ value, onChange }: BlockTypePickerProps) {
  return (
    <TabPicker
      ariaLabel="Block type"
      value={value}
      options={OPTIONS}
      onChange={onChange}
    />
  );
}

export default BlockTypePicker;
