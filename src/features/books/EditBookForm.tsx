import CardEditForm from "../../components/Card/CardEditForm";
import type { CardEditValues } from "../../components/Card/CardEditForm";
import type { BookType } from "../../types/book";

interface EditBookFormProps {
    onClose: () => void;
    onDelete: () => void;
    onSave: (title: string, actualPage: number, totalPage: number, image?: string) => void
    book: BookType;
}

function EditBookForm({ onClose, onDelete, onSave, book }: EditBookFormProps) {
    const handleSave = ({ title, current, target, image }: CardEditValues) => {
        onSave(title, current, target, image);
        onClose();
    };

    return (
        <CardEditForm
            formTitle="Edit book"
            idPrefix="book"
            initialValues={{
                title: book.title,
                current: book.actualPage,
                target: book.totalPage,
                image: book.image,
            }}
            currentLabel="Actual Page:"
            targetLabel="Total Page:"
            onSave={handleSave}
            onClose={onClose}
            onDelete={onDelete}
            deleteButtonName="Delete"
            showImage
            minCurrent={0}
            minTarget={1}
            step={1}
            clampCurrentToTarget
        />
    );
}

export default EditBookForm;
