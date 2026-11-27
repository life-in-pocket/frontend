import { useState } from "react";
import BlockForm, { FormInputClass } from "../BlockForm/BlockForm";
import ProgresBar from "../ProgresBar/ProgresBar";

export interface CardEditValues {
    title: string;
    current: number;
    target: number;
    image?: string;
    isActive?: boolean;
}

interface CardEditFormProps {
    formTitle: string;
    idPrefix: string;
    initialValues: CardEditValues;
    currentLabel: string;
    targetLabel: string;
    onSave: (values: CardEditValues) => void;
    onClose: () => void;
    onDelete: () => void;
    deleteButtonName?: string;
    showImage?: boolean;
    showActiveToggle?: boolean;
    activeLabel?: string;
    minCurrent?: number;
    minTarget?: number;
    maxValue?: number;
    step?: number;
    clampCurrentToTarget?: boolean;
}

function parseNumber(value: string, fallback: number) {
    const parsed = Number.parseFloat(value);
    return Number.isNaN(parsed) ? fallback : parsed;
}

function clamp(value: number, min: number, max?: number) {
    const withMin = Math.max(min, value);
    return max === undefined ? withMin : Math.min(max, withMin);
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

function CardEditForm({
    formTitle,
    idPrefix,
    initialValues,
    currentLabel,
    targetLabel,
    onSave,
    onClose,
    onDelete,
    deleteButtonName,
    showImage = false,
    showActiveToggle = false,
    activeLabel = "Active:",
    minCurrent = 0,
    minTarget = 0,
    maxValue,
    step = 0.5,
    clampCurrentToTarget = false,
}: CardEditFormProps) {
    const [title, setTitle] = useState(initialValues.title);
    const [current, setCurrent] = useState(initialValues.current);
    const [target, setTarget] = useState(initialValues.target);
    const [image, setImage] = useState(initialValues.image ?? "");
    const [isActive, setIsActive] = useState(initialValues.isActive ?? false);

    const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        onSave({
            title: title.trim(),
            current,
            target,
            ...(showImage ? { image: image.trim() || undefined } : {}),
            ...(showActiveToggle ? { isActive } : {}),
        });
    };

    const handleCurrentChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const max = clampCurrentToTarget ? target : maxValue;
        setCurrent(clamp(parseNumber(event.target.value, current), minCurrent, max));
    };

    const handleTargetChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const nextTarget = clamp(parseNumber(event.target.value, target), minTarget, maxValue);
        setTarget(nextTarget);

        if (clampCurrentToTarget && current > nextTarget) {
            setCurrent(nextTarget);
        }
    };

    return (
        <BlockForm
            onClose={onClose}
            onSubmit={handleSubmit}
            onDelete={onDelete}
            title={formTitle}
            buttons
            buttonName={deleteButtonName}
        >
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
                            onChange={(event) => setImage(event.target.value)}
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
                            value={title}
                            onChange={(event) => setTitle(event.target.value)}
                            required
                        />
                    </FormRow>

                    <FormRow htmlFor={`${idPrefix}-current`} label={currentLabel}>
                        <input
                            className={`${FormInputClass} min-w-0 flex-1`}
                            type="number"
                            id={`${idPrefix}-current`}
                            name={`${idPrefix}-current`}
                            value={current}
                            step={step}
                            min={minCurrent}
                            max={clampCurrentToTarget ? target : maxValue}
                            onChange={handleCurrentChange}
                        />
                    </FormRow>

                    <FormRow htmlFor={`${idPrefix}-target`} label={targetLabel}>
                        <input
                            className={`${FormInputClass} min-w-0 flex-1`}
                            type="number"
                            id={`${idPrefix}-target`}
                            name={`${idPrefix}-target`}
                            value={target}
                            step={step}
                            min={minTarget}
                            max={maxValue}
                            onChange={handleTargetChange}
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
                                onClick={() => setIsActive((previous) => !previous)}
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

                    <ProgresBar currentTime={current} targetTime={target} />
                </div>
            </div>
        </BlockForm>
    );
}

export default CardEditForm;
