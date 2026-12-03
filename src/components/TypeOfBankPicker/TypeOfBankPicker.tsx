import { useState, useRef } from "react";

export type BankType = "balance" | "income" | "outcome";

interface TypeOfBankPickerProps {
    value: BankType;
    onChange: (type: BankType) => void;
}

const OPTIONS: { value: BankType; label: string }[] = [
  { value: "balance", label: "Balance" },
  { value: "income", label: "Income" },
  { value: "outcome", label: "Outcome" },
];

function TypeOfBankPicker({ value, onChange }: TypeOfBankPickerProps) {

    const [indicator, setIndicator] = useState({ left: 0, width: 0 });
    const itemRefs = useRef<Partial<Record<BankType, HTMLButtonElement | null>>>({});

    return (
        <div
        role="tablist"
        className="relative isolate flex items-center justify-center gap-8 px-4 py-2 text-[2rem]"
        >
            <span
                aria-hidden="true"
                className="absolute top-2 bottom-2 left-0 -z-10 transition-[transform,width] duration-[350ms] ease-[cubic-bezier(0.4,0,0.2,1)] motion-reduce:transition-none"
                style={{ transform: `translateX(${indicator.left}px)`, width: indicator.width }}
            />

            {OPTIONS.map(({ value: optValue, label }) => {
                const isActive = value === optValue;
                return (
                <button
                    key={optValue}
                    ref={(el) => {
                    itemRefs.current[optValue] = el;
                    }}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => onChange(optValue)}
                    className={`relative cursor-pointer border-none bg-transparent px-5 py-4 transition-[color,opacity] duration-[250ms] ease-in hover:text-second-accent-hover hover:opacity-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-second-accent motion-reduce:transition-none ${
                    isActive ? "text-second-accent opacity-100" : ""
                    }`}
                >
                    {label}
                </button>
                );
            })}
        </div>
    )
}

export default TypeOfBankPicker