import CardEditForm from "../../components/Card/CardEditForm";
import type { CardEditValues } from "../../components/Card/CardEditForm";
import type { UpdateBlockPayload } from "../../api/tasks";

interface EditBlockFormProps {
    onClose: () => void;
    onDelete: () => void;
    onSave: (updatedBlock: UpdateBlockPayload) => void;
    initialTitle: string;
    initialTime: number;
    initialTarget: number;
    initialIsActiveBlock: boolean;
}

function EditBlockForm({ onClose, onDelete, onSave, initialTitle, initialTime, initialTarget, initialIsActiveBlock }: EditBlockFormProps) {
    const handleSave = ({ title, current, target, isActive }: CardEditValues) => {
        onSave({
            title,
            time: current,
            target,
            isActive: isActive ?? false,
        });
    };

    return (
        <CardEditForm
            formTitle="Edit block"
            idPrefix="block"
            initialValues={{
                title: initialTitle,
                current: initialTime,
                target: initialTarget,
                isActive: initialIsActiveBlock,
            }}
            currentLabel="Time:"
            targetLabel="Target:"
            onSave={handleSave}
            onClose={onClose}
            onDelete={onDelete}
            deleteButtonName="delete"
            showActiveToggle
            activeLabel="Active block:"
            minCurrent={0}
            minTarget={0}
            maxValue={24}
            step={0.5}
        />
    );
}

export default EditBlockForm;
