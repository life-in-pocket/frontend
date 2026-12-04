import { useState } from "react";
import type { FormEvent } from "react";
import BlockForm from "../BlockForm/BlockForm";
import CardFormFields from "./CardFormFields";
import { clamp, parseNumber, type CardFormValues } from "./cardFormUtils";

interface CardCreateFormProps {
    formTitle: string;
    idPrefix: string;
    initialValues?: Partial<CardFormValues>;
    currentLabel: string;
    targetLabel: string;
    onCreate: (values: CardFormValues) => void;
    onClose: () => void;
    cancelButtonName?: string;
    showImage?: boolean;
    showActiveToggle?: boolean;
    activeLabel?: string;
    minCurrent?: number;
    minTarget?: number;
    maxValue?: number;
    step?: number;
    clampCurrentToTarget?: boolean;
}

function CardCreateForm({
    formTitle,
    idPrefix,
    initialValues = {},
    currentLabel,
    targetLabel,
    onCreate,
    onClose,
    cancelButtonName = "Cancel",
    showImage = false,
    showActiveToggle = false,
    activeLabel = "Active:",
    minCurrent = 0,
    minTarget = 0,
    maxValue,
    step = 0.5,
    clampCurrentToTarget = false,
}: CardCreateFormProps) {
    const [title, setTitle] = useState(initialValues.title ?? "New Card");
    const [current, setCurrent] = useState(initialValues.current ?? 1);
    const [target, setTarget] = useState(initialValues.target ?? 2);
    const [image, setImage] = useState(initialValues.image ?? "");
    const [isActive, setIsActive] = useState(initialValues.isActive ?? false);

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        onCreate({
            title: title.trim(),
            current,
            target,
            ...(showImage ? { image: image.trim() || undefined } : {}),
            ...(showActiveToggle ? { isActive } : {}),
        });
        onClose();
    };

    const handleCurrentChange = (value: string) => {
        const max = clampCurrentToTarget ? target : maxValue;
        setCurrent(clamp(parseNumber(value, current), minCurrent, max));
    };

    const handleTargetChange = (value: string) => {
        const nextTarget = clamp(parseNumber(value, target), minTarget, maxValue);
        setTarget(nextTarget);

        if (clampCurrentToTarget && current > nextTarget) {
            setCurrent(nextTarget);
        }
    };

    return (
        <BlockForm
            onClose={onClose}
            onSubmit={handleSubmit}
            title={formTitle}
            buttons
            buttonName={cancelButtonName}
        >
            <CardFormFields
                idPrefix={idPrefix}
                values={{ title, current, target, image, isActive }}
                onTitleChange={setTitle}
                onCurrentChange={handleCurrentChange}
                onTargetChange={handleTargetChange}
                onImageChange={setImage}
                onActiveChange={setIsActive}
                currentLabel={currentLabel}
                targetLabel={targetLabel}
                activeLabel={activeLabel}
                showImage={showImage}
                showActiveToggle={showActiveToggle}
                minCurrent={minCurrent}
                minTarget={minTarget}
                maxValue={maxValue}
                step={step}
                clampCurrentToTarget={clampCurrentToTarget}
            />
        </BlockForm>
    );
}

export default CardCreateForm;
