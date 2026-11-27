import ProgresBar from "../../components/ProgresBar/ProgresBar";
import { BookType } from "../../types/book"
import { useState } from "react";
import EditBookForm from "./EditBookForm";
import CardShell from "../../components/Card/CardShell";
import CardCover from "../../components/Card/CardCover";
import CardBody from "../../components/Card/CardBody";
import CardHeader from "../../components/Card/CardHeader";
import CardText from "../../components/Card/CardText";
import CardProgress from "../../components/Card/CardProgress";

interface BookProps {
    book: BookType;
    isEditing: boolean;
    onDelete: () => void
}


function Book({book, isEditing, onDelete} : BookProps) {

    const [isFormOpen, setIsFormOpen] = useState<boolean>(false)

    return (
        <div>
            <CardShell onFormOpen={() => setIsFormOpen(true)} >
                <CardCover image={book.image ?? ""} title={book.title} />
                <CardBody>
                    <CardHeader title={book.title} />
                    <CardText description={book.description} />
                    <CardProgress current={book.actualPage} total={book.totalPage} />
                </CardBody>
            </CardShell>

            {isEditing && isFormOpen &&
                <EditBookForm 
                    onClose={() => setIsFormOpen(false)}
                    onDelete={onDelete}
                    onSave={() => {}}
                    book={book}
                />
            }
        </div>
    );
}

export default Book
