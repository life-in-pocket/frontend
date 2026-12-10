import { useState } from "react";
import CardShell from "../../components/Card/CardShell";
import CardCover from "../../components/Card/CardCover";
import CardBody from "../../components/Card/CardBody";
import CardHeader from "../../components/Card/CardHeader";
import CardText from "../../components/Card/CardText";
import CardProgress from "../../components/Card/CardProgress";
import EditBookForm from "./EditBookForm";
import type { BookType } from "../../types/book";
import { updateBook } from "../../api/books";

interface BookProps {
    book: BookType;
    isEditing: boolean;
    onDelete: () => void
}

function Book({ book, isEditing, onDelete }: BookProps) {
    const [isFormOpen, setIsFormOpen] = useState<boolean>(false);
    const [title, setTitle] = useState<string>(book.title);
    const [actual, setActual] = useState<number>(book.actualPage);
    const [total, setTotal] = useState<number>(book.totalPage);
    const [image, setImage] = useState<string | undefined>(book.image);

    const handleSaveMethod = (
        newTitle: string,
        newActual: number,
        newTotal: number,
        newImage?: string,
    ) => {
        updateBook(book.id, { title: newTitle, actualPage: newActual, totalPage: newTotal, image: newImage })
            .then((updatedBook) => {
                setTitle(updatedBook.title);
                setActual(updatedBook.actualPage);
                setTotal(updatedBook.totalPage);
                setImage(updatedBook.image);
                setIsFormOpen(false);
            });
    };

    return (
        <div>
            <CardShell onFormOpen={() => setIsFormOpen(true)} variant="book">
                <CardCover image={image ?? ""} title={title} />
                <CardBody>
                    <CardHeader title={title} className="text-2xl font-semibold leading-tight sm:text-3xl" />
                    <CardText description={book.description} />
                    <CardProgress current={actual} total={total} />
                </CardBody>
            </CardShell>

            {isEditing && isFormOpen && (
                <EditBookForm
                    onClose={() => setIsFormOpen(false)}
                    onDelete={onDelete}
                    onSave={handleSaveMethod}
                    book={{ ...book, title, actualPage: actual, totalPage: total, image }}
                />
            )}
        </div>
    );
}

export default Book;
