'use client';

import { BooksContext } from "@/context/BookContext";
import { Book } from "@/types/bookType";
import React, { useContext } from 'react';
import { toast } from "react-toastify";



const ReadButton = ({ book }: { book: Book }) => {

    const {readBooks, setReadBooks} = useContext(BooksContext);

    const isAlreadyRead = readBooks.some((savedBook) => savedBook.bookId === book.bookId);

    const handleReadBook = () => {

        if (readBooks.some((savedBook) => savedBook.bookId === book.bookId)) {
            toast.info(`"${book.bookName}" is already in your read list.`);
            return;
        }

        setReadBooks([...readBooks, book]);

        toast.success(`You have read ${book.bookName}`);

    }
    return (
        <button
        disabled={isAlreadyRead}
        className="rounded-lg border border-[#131313]/30 px-7 py-3 font-medium text-[#131313] transition hover:border-[#23BE0A] hover:text-[#23BE0A] cursor-pointer disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:border-[#131313]/30 disabled:hover:text-[#131313]"
        onClick={() => handleReadBook()}
        >
        {isAlreadyRead ? 'Already Read' : 'Read Book'}
        </button>
    );
};

export default ReadButton;