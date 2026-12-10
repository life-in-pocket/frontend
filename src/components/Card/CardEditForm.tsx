import { useState } from "react";
import type { FormEvent } from "react";
import BlockForm from "../BlockForm/BlockForm";
import CardFormFields from "./CardFormFields";
import { clamp, parseNumber, type CardFormValues } from "./cardFormUtils";

export type CardEditValues = CardFormValues;

interface CardEditFormProps {
    formTitle: string;
    idPrefix: string;
    initialValues: CardFormValues;
    currentLabel: string;
    targetLabel: string;
    onSave: (values: CardFormValues) => void;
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

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        onSave({
            title: title.trim(),
            current,
            target,
            ...(showImage ? { image: image.trim() || undefined } : {}),
            ...(showActiveToggle ? { isActive } : {}),
        });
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
            onDelete={onDelete}
            title={formTitle}
            buttons
            buttonName={deleteButtonName}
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

export default CardEditForm;
