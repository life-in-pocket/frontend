import { useState } from "react";
import Sidebar from "../features/sidebar/Sidebar";
import Book from "../features/books/Book";
import { BookType } from "../types/book";

function Library() {

    const [books] = useState<BookType[]>([
        {
            id: 1,
            title: "1984",
            description: "A dystopian novel",
            activePage: 120,
            totalPage: 334,
        },
    ]);

    return (
        <div className="grid grid-cols-[18rem_1fr] min-h-screen">
                    <Sidebar />
                    <main className="grid grid-cols-1 grid-rows-[9rem_1fr] min-h-screen p-8">
                        
                        <section className="w-full py-8">
                            {books.map((book) => (
                                <Book
                                    key={book.id}
                                    book={book}
                                />
                            ))}
                        </section>

                    </main>
                </div>
    );
}

export default Library;
