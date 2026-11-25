import { useState } from "react";
import Sidebar from "../features/sidebar/Sidebar";
import Book from "../features/books/Book";
import CreateBook from "../features/books/CreateBook";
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
                        
                        <section className="flex flex-col w-full py-8 gap-8">
                            {books.map((book) => (
                                <Book
                                    key={book.id}
                                    book={book}
                                />
                            ))}
                            <CreateBook onSave={() => {}} isEditing={true} />
                        </section>
                    </main>
                </div>
    );
}

export default Library;
