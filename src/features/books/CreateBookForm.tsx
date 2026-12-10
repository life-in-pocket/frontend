import CardCreateForm from "../../components/Card/CardCreateForm";
import type { CardFormValues } from "../../components/Card/cardFormUtils";

interface CreateBookFormProps {
    onCreate: (title: string, actualPage: number, totalPage: number, image?: string) => void;
    onClose: () => void;
}

function CreateBookForm({ onCreate, onClose }: CreateBookFormProps) {
    const handleCreate = ({ title, current, target, image }: CardFormValues) => {
        onCreate(title, current, target, image);
    };

    return (
        <CardCreateForm
            formTitle="Create New Book"
            idPrefix="book"
            initialValues={{ title: "New Book", current: 1, target: 2 }}
            currentLabel="Actual Page:"
            targetLabel="Total Page:"
            onCreate={handleCreate}
            onClose={onClose}
            showImage
            minCurrent={0}
            minTarget={1}
            step={1}
            clampCurrentToTarget
        />
    );
}

export default CreateBookForm;
