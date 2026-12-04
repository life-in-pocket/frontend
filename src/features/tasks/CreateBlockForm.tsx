import CardCreateForm from "../../components/Card/CardCreateForm";
import type { CardFormValues } from "../../components/Card/cardFormUtils";

interface CreateBlockFormProps {
    onCreate: (title: string, time: number, target: number) => void;
    onClose: () => void;
    title: string;
    time: number;
    target?: number;
}

function CreateBlockForm({ onCreate, onClose, title = "New Block", time = 1, target = 2 }: CreateBlockFormProps) {
    const handleCreate = ({ title: newTitle, current, target: newTarget }: CardFormValues) => {
        onCreate(newTitle, current, newTarget);
    };

    return (
        <CardCreateForm
            formTitle="Create New Block"
            idPrefix="block"
            initialValues={{ title, current: time, target }}
            currentLabel="Time:"
            targetLabel="Target:"
            onCreate={handleCreate}
            onClose={onClose}
            minCurrent={0}
            minTarget={0}
            maxValue={24}
            step={0.5}
        />
    );
}

export default CreateBlockForm;
