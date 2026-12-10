import { useEffect, useState } from "react";
import Book from "./Book";
import CreateBook from "./CreateBook";
import { createBook, deleteBook, getBooks } from "../../api/books";
import type { BookType } from "../../types/book";

interface BooksSectionProps {
  isEditing: boolean;
}

function BooksSection({ isEditing }: BooksSectionProps) {
  const [books, setBooks] = useState<BookType[]>([]);

  useEffect(() => {
    let cancelled = false;

    getBooks()
      .then((loadedBooks) => {
        if (!cancelled) setBooks(loadedBooks);
      })
      .catch((error) => {
        if (!cancelled) console.error("Failed to load books:", error);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const handleCreateBook = (
    title: string,
    actualPage: number,
    totalPage: number,
    image?: string,
  ) => {
    createBook({ title, actualPage, totalPage, image })
      .then((newBook) => {
        setBooks((previousBooks) => [...previousBooks, newBook]);
      })
      .catch((error) => {
        console.error("Failed to create book:", error);
      });
  };

  const handleDeleteBook = (idBook: number) => {
    deleteBook(idBook)
      .then(() => {
        setBooks((previousBooks) => previousBooks.filter((book) => book.id !== idBook));
      })
      .catch((error) => {
        console.error(`Failed to delete book with ID ${idBook}:`, error);
      });
  };

  return (
    <section className="flex w-full flex-col gap-8 px-8 pb-8">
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
  );
}

export default BooksSection;
