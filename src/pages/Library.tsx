import { useState } from "react";
import Sidebar from "../features/sidebar/Sidebar";
import Book from "../features/books/Book";
import CreateBook from "../features/books/CreateBook";
import { BookType } from "../types/book";

function Library() {

    const [books, setBooks] = useState<BookType[]>([
        {
            id: 1,
            title: "1984",
            description: "A dystopian novel",
            actualPage: 120,
            totalPage: 334,
        },
    ]);
    const [isEditing, setIsEditing] = useState<boolean>(false);

    const handleCreateBook = (title: string, actualPage: number, totalPage: number, image?: string) => {
        setBooks((prevBooks) => [
            ...prevBooks,
            {
                id: prevBooks.length + 1,
                title,
                description: "",
                actualPage,
                totalPage,
                image,
            },
        ]);
    };

    const handleDeleteBook = (idBook: number) => {
        let newBooks = books.filter((book) => idBook != book.id);
        setBooks(newBooks);
    }

    return (
        <div className="grid grid-cols-[18rem_1fr] min-h-screen">
            <Sidebar />
            <main className="grid grid-cols-1 grid-rows-[auto_1fr] min-h-screen p-8">
                <header className="flex justify-end">
                    <button
                        type="button"
                        onClick={() => setIsEditing((prev) => !prev)}
                        className={`absolute top-2 right-2 p-2 rounded-lg transition-colors cursor-pointer hover:text-blue-600 ${
                            isEditing 
                                ? "text-gray-500" 
                                : "text-gray-100"
                            }`}
                        aria-label="Edit block"
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="32"
                            height="32"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >
                            <path d="M12 20h9" />
                            <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
                        </svg>
                    </button>
                </header>
                <section className="flex flex-col w-full py-8 gap-8">
                    {books.map((book) => (
                        <Book
                            key={book.id}
                            book={book}
                            isEditing={isEditing}
                            onDelete={() => handleDeleteBook(book.id)}
                        />
                    ))}
                    <CreateBook onCreate={handleCreateBook} isEditing={isEditing} />
                </section>
            </main>
        </div>
    );
}

export default Library;
