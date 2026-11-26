import ProgresBar from "../../components/ProgresBar/ProgresBar";
import { BookType } from "../../types/book"
import { useState } from "react";
import EditBookForm from "./EditBookForm";
import React from "react";

interface BookProps {
    book: BookType;
    isEditing: boolean;
    onDelete: () => void
}


function Book({book, isEditing, onDelete} : BookProps) {

    const [isFormOpen, setIsFormOpen] = useState<boolean>(false)

    return (
        <div>
            <article className="flex h-auto min-h-56 w-full flex-row items-center gap-6 rounded-2xl border-4 border-accent bg-sidebar p-6 shadow-lg">
                <img
                    src={book.image}
                    alt={`Cover of ${book.title}`}
                    className="h-auto w-32 shrink-0 rounded-xl object-cover sm:w-40"
                />

                <div className="flex min-w-0 flex-1 flex-col gap-4">
                    <h2 className="text-2xl font-semibold leading-tight sm:text-3xl">{book.title}</h2>
                    <p className="text-xl text-light/80">{book.description}</p>

                    <ProgresBar currentTime={book.actualPage} targetTime={book.totalPage} />

                    <p className="text-base text-gray">
                        {book.actualPage} / {book.totalPage} pages
                    </p>
                </div>
            </article>

            {isEditing && isFormOpen &&
                <EditBookForm 
                    onClose={() => setIsFormOpen(false)}
                    onDelete={onDelete}
                    onSave={() => {}}
                    isEditing={isEditing} 
                    book={book}
                />
            }
        </div>
    );
}

export default Book
