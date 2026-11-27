import ProgresBar from "../ProgresBar/ProgresBar";
import { FormInputClass } from "../BlockForm/BlockForm";
import { CardFormValues } from "./cardFormUtils";

interface CardFormFieldsProps {
    idPrefix: string;
    values: CardFormValues;
    onTitleChange: (value: string) => void;
    onCurrentChange: (value: string) => void;
    onTargetChange: (value: string) => void;
    onImageChange: (value: string) => void;
    onActiveChange?: (value: boolean) => void;
    currentLabel: string;
    targetLabel: string;
    activeLabel?: string;
    showImage?: boolean;
    showActiveToggle?: boolean;
    minCurrent?: number;
    minTarget?: number;
    maxValue?: number;
    step?: number;
    clampCurrentToTarget?: boolean;
}

interface FormRowProps {
    htmlFor: string;
    label: string;
    children: React.ReactNode;
}

function FormRow({ htmlFor, label, children }: FormRowProps) {
    return (
        <div className="flex items-center gap-2">
            <label htmlFor={htmlFor} className="w-32 shrink-0">{label}</label>
            {children}
        </div>
    );
}

function CardFormFields({
    idPrefix,
    values,
    onTitleChange,
    onCurrentChange,
    onTargetChange,
    onImageChange,
    onActiveChange,
    currentLabel,
    targetLabel,
    activeLabel = "Active:",
    showImage = false,
    showActiveToggle = false,
    minCurrent = 0,
    minTarget = 0,
    maxValue,
    step = 0.5,
    clampCurrentToTarget = false,
}: CardFormFieldsProps) {
    const image = values.image ?? "";
    const isActive = values.isActive ?? false;

    return (
        <div className={showImage ? "flex flex-row items-start gap-6" : "flex flex-col gap-3"}>
            {showImage && (
                <div className="flex w-40 shrink-0 flex-col gap-2">
                    <label htmlFor={`${idPrefix}-image`} className="text-xl">Image:</label>

                    <div className="flex h-56 w-full items-center justify-center overflow-hidden rounded-xl border-2 border-accent bg-background">
                        {image.trim() ? (
                            <img
                                src={image.trim()}
                                alt="Cover preview"
                                className="h-full w-full object-cover"
                            />
                        ) : (
                            <svg
                                aria-hidden="true"
                                focusable="false"
                                width="64"
                                height="64"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.5"
                            >
                                <rect x="3" y="3" width="18" height="18" rx="2" />
                                <circle cx="8.5" cy="8.5" r="1.5" />
                                <path d="m21 15-5-5L5 21" />
                            </svg>
                        )}
                    </div>

                    <input
                        className={`${FormInputClass} w-full text-base`}
                        type="url"
                        id={`${idPrefix}-image`}
                        name={`${idPrefix}-image`}
                        placeholder="Cover URL"
                        value={image}
                        onChange={(event) => onImageChange(event.target.value)}
                    />
                </div>
            )}

            <div className={showImage ? "flex min-w-0 flex-1 flex-col gap-3" : "flex flex-col gap-3"}>
                <FormRow htmlFor={`${idPrefix}-title`} label="Title:">
                    <input
                        className={`${FormInputClass} min-w-0 flex-1`}
                        type="text"
                        id={`${idPrefix}-title`}
                        name={`${idPrefix}-title`}
                        value={values.title}
                        onChange={(event) => onTitleChange(event.target.value)}
                        required
                    />
                </FormRow>

                <FormRow htmlFor={`${idPrefix}-current`} label={currentLabel}>
                    <input
                        className={`${FormInputClass} min-w-0 flex-1`}
                        type="number"
                        id={`${idPrefix}-current`}
                        name={`${idPrefix}-current`}
                        value={values.current}
                        step={step}
                        min={minCurrent}
                        max={clampCurrentToTarget ? values.target : maxValue}
                        onChange={(event) => onCurrentChange(event.target.value)}
                    />
                </FormRow>

                <FormRow htmlFor={`${idPrefix}-target`} label={targetLabel}>
                    <input
                        className={`${FormInputClass} min-w-0 flex-1`}
                        type="number"
                        id={`${idPrefix}-target`}
                        name={`${idPrefix}-target`}
                        value={values.target}
                        step={step}
                        min={minTarget}
                        max={maxValue}
                        onChange={(event) => onTargetChange(event.target.value)}
                    />
                </FormRow>

                {showActiveToggle && (
                    <div className="flex items-center gap-2">
                        <span id={`${idPrefix}-active-label`} className="w-32 shrink-0 select-none">
                            {activeLabel}
                        </span>
                        <button
                            id={`${idPrefix}-active`}
                            type="button"
                            role="switch"
                            aria-checked={isActive}
                            aria-labelledby={`${idPrefix}-active-label`}
                            onClick={() => onActiveChange?.(!isActive)}
                            className={`relative inline-flex h-8 w-14 shrink-0 cursor-pointer items-center rounded-full p-1 transition-colors disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--second-accent-color) ${
                                isActive ? "bg-second-accent" : "bg-gray-500"
                            }`}
                        >
                            <span
                                aria-hidden="true"
                                className={`block size-6 rounded-full bg-white shadow transition-transform ${
                                    isActive ? "translate-x-6" : "translate-x-0"
                                }`}
                            />
                        </button>
                    </div>
                )}

                <ProgresBar currentTime={values.current} targetTime={values.target} />
            </div>
        </div>
    );
}

export default CardFormFields;
