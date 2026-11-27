import BlockForm, { FormInputClass } from "../../components/BlockForm/BlockForm";
import ProgresBar from "../../components/ProgresBar/ProgresBar";
import { useState } from "react";
import { BookType } from "../../types/book";

interface EditBookFormProps {
    onClose: () => void;
    onDelete: () => void;
    onSave: (title: string, actualPage: number, totalPage: number, image?: string) => void
    book: BookType;
}

function EditBookForm({ onClose, onDelete, onSave, book }: EditBookFormProps) {

    const [temporaryTitle, setTemporaryTitle] = useState<string>(book.title);
    const [temporaryActualPage, setTemporaryActualPage] = useState<number>(book.actualPage);
    const [temporaryTotalPage, setTemporaryTotalPage] = useState<number>(book.totalPage);
    const [temporaryImage, setTemporaryImage] = useState<string>(book.image ?? "");

    const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        onSave(
            temporaryTitle,
            temporaryActualPage,
            temporaryTotalPage,
            temporaryImage.trim() || undefined,
        );
        onClose();
    }

    const parseNumber = (value: string, fallback: number) => {
        const parsed = Number.parseInt(value, 10);
        return Number.isNaN(parsed) ? fallback : parsed;
    };

    return (
        <BlockForm
            onClose={onClose}
            onSubmit={handleSubmit}
            onDelete={onDelete}
            title="Edit book"
            buttons
            buttonName="Delete"
        >
            <div className="flex flex-row items-start gap-6">
                <div className="flex w-40 shrink-0 flex-col gap-2">
                    <label htmlFor="book-image" className="text-xl">Image:</label>

                    <div className="flex h-56 w-full items-center justify-center overflow-hidden rounded-xl border-2 border-accent bg-background">
                        {temporaryImage.trim() ? (
                            <img
                                src={temporaryImage.trim()}
                                alt="Book cover preview"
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
                        id="book-image"
                        name="book-image"
                        placeholder="Cover URL"
                        value={temporaryImage}
                        onChange={(e) => setTemporaryImage(e.target.value)}
                    />
                </div>

                <div className="flex min-w-0 flex-1 flex-col gap-3">
                    <div className="flex items-center gap-2">
                        <label htmlFor="book-title" className="w-32 shrink-0">Title:</label>
                        <input
                            className={`${FormInputClass} min-w-0 flex-1`}
                            type="text"
                            id="book-title"
                            name="book-title"
                            value={temporaryTitle}
                            onChange={(event) => setTemporaryTitle(event.target.value)}
                            required
                        />
                    </div>

                    <div className="flex items-center gap-2">
                        <label htmlFor="book-actual-page" className="w-32 shrink-0">Actual Page:</label>
                        <input
                            className={`${FormInputClass} min-w-0 flex-1`}
                            type="number"
                            id="book-actual-page"
                            name="book-actual-page"
                            value={temporaryActualPage}
                            step="1"
                            min="0"
                            max={temporaryTotalPage}
                            onChange={(event) => setTemporaryActualPage(
                                Math.min(temporaryTotalPage, Math.max(0, parseNumber(event.target.value, temporaryActualPage)))
                            )}
                        />
                    </div>

                    <div className="flex items-center gap-2">
                        <label htmlFor="book-total-page" className="w-32 shrink-0">Total Page:</label>
                        <input
                            className={`${FormInputClass} min-w-0 flex-1`}
                            type="number"
                            id="book-total-page"
                            name="book-total-page"
                            value={temporaryTotalPage}
                            step="1"
                            min="1"
                            onChange={(event) => setTemporaryTotalPage(
                                Math.max(1, parseNumber(event.target.value, temporaryTotalPage))
                            )}
                        />
                    </div>

                    <ProgresBar currentTime={temporaryActualPage} targetTime={temporaryTotalPage} />
                </div>
            </div>
        </BlockForm>
    )
}

export default EditBookForm
