import { useLayoutEffect, useRef, useState } from "react";

export interface TabOption<T extends string> {
  value: T;
  label: string;
}

interface TabPickerProps<T extends string> {
  value: T;
  options: readonly TabOption<T>[];
  onChange: (value: T) => void;
  ariaLabel: string;
  className?: string;
}

function TabPicker<T extends string>({
  value,
  options,
  onChange,
  ariaLabel,
  className = "",
}: TabPickerProps<T>) {
  const [indicator, setIndicator] = useState({ left: 0, width: 0 });
  const itemRefs = useRef<Partial<Record<T, HTMLButtonElement | null>>>({});

  useLayoutEffect(() => {
    const update = () => {
      const element = itemRefs.current[value];
      if (element) {
        setIndicator({ left: element.offsetLeft, width: element.offsetWidth });
      }
    };

    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [value, options]);

  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className={`relative isolate flex items-center justify-center gap-8 px-4 py-2 text-[2rem] ${className}`}
    >
      <span
        aria-hidden="true"
        className="absolute top-2 bottom-2 left-0 -z-10 rounded-2xl bg-second-accent/15 transition-[transform,width] duration-[350ms] ease-[cubic-bezier(0.4,0,0.2,1)] motion-reduce:transition-none"
        style={{ transform: `translateX(${indicator.left}px)`, width: indicator.width }}
      />

      {options.map(({ value: optionValue, label }) => {
        const isActive = value === optionValue;

        return (
          <button
            key={optionValue}
            ref={(element) => {
              itemRefs.current[optionValue] = element;
            }}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(optionValue)}
            className={`relative cursor-pointer rounded-xl border-none bg-transparent px-5 py-4 transition-[color,opacity] duration-[250ms] ease-in hover:text-second-accent-hover hover:opacity-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-second-accent motion-reduce:transition-none ${
              isActive ? "text-second-accent opacity-100" : "opacity-75"
            }`}
          >
            {label}
          </button>
        );
      })}
    </div>
  );
}

export default TabPicker;
