import BlockForm from "../../components/BlockForm/BlockForm";
import ProgresBar from "../../components/ProgresBar/ProgresBar";
import { useState } from "react";
import { FormContainerClass, FormInputClass } from "../../components/BlockForm/BlockForm";
import { BookType } from "../../types/book";

interface EditBookFormProps {
    onClose: () => void;
    onDelete: () => void;
    onSave: (title: string, actualPage: number, totalPage: number, image?: string) => void
    isEditing: boolean;
    book: BookType;
}

function EditBookForm({ onClose, onDelete, onSave, isEditing, book }: EditBookFormProps) {

    const [temporaryTitle, setTemporaryTitle] = useState<string>(book.title);
    const [temporaryActualPage, setTemporaryActualPage] = useState<number>(book.actualPage);
    const [temporaryTotalPage, setTemporaryTotalPage] = useState<number>(book.totalPage);
    const [temporaryImage, setTemporaryImage] = useState<string | undefined>(book.image);
    
    const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event?.preventDefault;
        onSave(temporaryTitle, temporaryActualPage, temporaryTotalPage, temporaryImage);
        onClose();
    }

    const parseNumber = (value: string, fallback: number) => {
        const parsed = Number.parseInt(value, 10);
        return Number.isNaN(parsed) ? fallback : parsed;
    };

    return (
        <>
            <BlockForm
                onClose={onClose}
                onSubmit={handleSubmit}
                onDelete={onDelete}
                title="Edit block"
                buttons
                buttonName="delete"
            >
                <div className={FormContainerClass}>
                    <label htmlFor="block-title">Title:</label>
                    <input
                        className={FormInputClass}
                        type="text"
                        id="block-title"
                        name="block-title"
                        value={temporaryTitle}
                        onChange={(event) => setTemporaryTitle(event.target.value)}
                        required
                    />
                </div>

                <div className={FormContainerClass}>
                    <label htmlFor="block-time">Time:</label>
                    <input
                        className={FormInputClass}
                        type="number"
                        id="block-time"
                        name="block-time"
                        value={temporaryActualPage}
                        step="0.5"
                        min="0"
                        max="24"
                        onChange={(event) => setTemporaryActualPage(parseNumber(event.target.value, book.actualPage))}
                    />
                </div>

                <div className={FormContainerClass}>
                    <label htmlFor="block-target">Target:</label>
                    <input
                        className={FormInputClass}
                        type="number"
                        id="block-target"
                        name="block-target"
                        value={temporaryTotalPage}
                        step="0.5"
                        min="0"
                        max="24"
                        onChange={(event) => setTemporaryTotalPage(parseNumber(event.target.value, book.totalPage))}
                    />
                </div>

                <ProgresBar currentTime={book.actualPage} targetTime={book.totalPage} />
            </BlockForm>
        </>
    )
}

export default EditBookForm