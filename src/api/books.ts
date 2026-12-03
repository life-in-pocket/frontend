import request from "./client";
import type { BookType } from "../types/book";

interface CreateBookPayload {
    title: string;
    actualPage: number;
    totalPage: number;
    image?: string;
}

interface UpdateBookPayload {
    title: string;
    actualPage: number;
    totalPage: number;
    image?: string;
}

interface BookResponse {
    id: number;
    title: string;
    actual_page: number;
    total_page: number;
    image_url: string;
}

const PATH = "/library";

const toBook = (book: BookResponse): BookType => ({
    id: book.id,
    title: book.title,
    actualPage: book.actual_page,
    totalPage: book.total_page,
    image: book.image_url,
    description: "",
});

const toBookPayload = (payload: CreateBookPayload | UpdateBookPayload) => ({
    title: payload.title,
    actual_page: payload.actualPage,
    total_page: payload.totalPage,
    image_url: payload.image?.trim() || "https://placehold.co/400x600?text=Book",
});

export const getBooks = async (): Promise<BookType[]> => {
    const data = await request<BookResponse[]>(`${PATH}/books`);
    return data.map(toBook);
};

export const createBook = async (payload: CreateBookPayload): Promise<BookType> => {
    const data = await request<BookResponse>(`${PATH}/book-create`, {
        method: "POST",
        body: JSON.stringify(toBookPayload(payload)),
    });
    return toBook(data);
};

export const deleteBook = (id: number): Promise<void> =>
    request<void>(`${PATH}/book-delete/${id}`, {
        method: "DELETE",
    });

export const updateBook = async (
    id: number,
    payload: UpdateBookPayload,
): Promise<BookType> => {
    const data = await request<BookResponse>(`${PATH}/book-update/${id}`, {
        method: "PATCH",
        body: JSON.stringify(toBookPayload(payload)),
    });
    return toBook(data);
};