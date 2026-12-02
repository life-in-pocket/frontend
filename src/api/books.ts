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

export const getBooks = async (): Promise<BookType[]> => {
    const data = await request<BookType[]>("/library/books");
    return data;
}

export const createBook = async (payload: CreateBookPayload): Promise<BookType> => {
    const data = await request<BookType>("/library/book-create", {
        method: "POST",
        body: JSON.stringify(payload),
    });
    return data;
};

export const deleteBook = (id: number): Promise<void> =>
    request<void>(`/library/book-delete/${id}`, { 
        method: "DELETE" 
    });

export const updateBook = async (id: number, payload: UpdateBookPayload): Promise<BookType> => {
    const data = await request<BookType>(`/library/book-update/${id}`, {
        method: "PATCH",
        body: JSON.stringify(payload),
    });
    return data;
}