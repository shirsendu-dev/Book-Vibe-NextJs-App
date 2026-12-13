'use client';

import { BooksContext } from "@/context/BookContext";
import { Book } from "@/types/bookType";
import React, { useContext } from 'react';
import { toast } from "react-toastify";

const WishlistButton = ({ book }: { book: Book }) => {

    const {wishlist, setWishlist} = useContext(BooksContext);

    const isAlreadyWishlisted = wishlist.some((savedBook) => savedBook.bookId === book.bookId);

    const handleAddToWishlist = () => {

        if (wishlist.some((savedBook) => savedBook.bookId === book.bookId)) {
            toast.info(`"${book.bookName}" is already in your wishlist.`);
            return;
        }

        setWishlist([...wishlist, book]);

        toast.info(`You have added ${book.bookName} to your wishlist`);

    }
    return (
        <button
        disabled={isAlreadyWishlisted}
        className="rounded-lg bg-[#59C6D2] px-7 py-3 font-medium text-black transition hover:bg-[#48b4c0] cursor-pointer disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:bg-[#59C6D2]"
        onClick={() => handleAddToWishlist()}>
        {isAlreadyWishlisted ? 'Already in Wishlist' : 'Add to Wishlist'}
        </button>
    );
};

export default WishlistButton;