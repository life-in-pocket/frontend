import { useState } from "react";
import CreateBookForm from "./CreateBookForm";
import CardCreate from "../../components/Card/CardCreate";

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

            <CardCreate isEditing={isEditing} onOpenForm={() => setIsFormOpen(true)} />
        </>
    );
}

export default CreateBook;