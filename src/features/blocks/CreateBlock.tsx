import { useState } from "react";
import CreateBlockForm from "./CreateBlockForm";
import CardCreate from "../../components/Card/CardCreate";

interface CreateBlockProps {
    onSave: (title: string, time: number, target: number) => void;
    isEditing: boolean;
}

function CreateBlock({ onSave, isEditing }: CreateBlockProps) {
    const [isFormOpen, setIsFormOpen] = useState(false);

    return (
        <>
            {isFormOpen && (
                <CreateBlockForm onCreate={onSave} onClose={() => setIsFormOpen(false)} title="New Block" time={1} target={2} />
            )}

            <CardCreate isEditing={isEditing} onOpenForm={() => setIsFormOpen(true)} />
        </>
    );
}

export default CreateBlock;