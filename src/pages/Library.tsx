import { useState, useEffect } from "react";
import Sidebar from "../features/sidebar/Sidebar";
import Book from "../features/books/Book";
import CreateBook from "../features/books/CreateBook";
import { createBook, deleteBook, getBooks } from "../api/books";
import { BookType } from "../types/book";

function Library() {

    const [books, setBooks] = useState<BookType[]>([]);
    const [isEditing, setIsEditing] = useState<boolean>(false);

    useEffect(() => {

        getBooks().then((books) => {
            setBooks(books);
        }).catch((error) => {
            console.error("Failed to load books:", error);
        });

    }, []);


    const handleCreateBook = (title: string, actualPage: number, totalPage: number, image?: string) => {

        createBook({ title, actualPage, totalPage, image }).then((newBook) => {
            setBooks((prevBooks) => [
            ...prevBooks,
            newBook
        ]);
        }).catch((error) => {
            console.error("Failed to create book:", error);
        });
    }

    const handleDeleteBook = (idBook: number) => {

        deleteBook(idBook).then(() => {
            console.log(`Book with ID ${idBook} deleted successfully.`);
            let newBooks = books.filter((book) => idBook != book.id);
            setBooks(newBooks);
        }).catch((error) => {
            console.error(`Failed to delete book with ID ${idBook}:`, error);
        });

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
