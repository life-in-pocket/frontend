import { useState } from "react";
import CreateBookForm from "./CreateBookForm";

interface CreateBookProps {
    onCreate: (title: string, actualPage: number, totalPage: number, image?: string) => void;
    isEditing: boolean;
}

function CreateBook({ onCreate, isEditing }: CreateBookProps) {
    const [isFormOpen, setIsFormOpen] = useState(false);

    function handleClose() {
        setIsFormOpen(false);
    }

    return (
        <>
            {isFormOpen && (
                <CreateBookForm onCreate={onCreate} onClose={handleClose}/>
            )}

            <button
                type="button"
                onClick={() => setIsFormOpen(true)}
                aria-label="Add Book"
                className={`${
                    isEditing ? "" : "hidden"
                } relative isolate flex h-auto min-h-56 w-full flex-row items-center justify-center gap-6 rounded-2xl bg-sidebar p-6 shadow-lg cursor-pointer before:absolute before:inset-0 before:-z-10 before:rounded-[inherit] before:bg-primary/20 before:content-[''] hover:before:opacity-40`}
            >
                <svg aria-hidden="true" focusable="false" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 1V23M1 12H23" />
                </svg>
            </button>
        </>
    );
}

export default CreateBook;