'use client';

import { Book } from '@/types/bookType';
import React, { createContext, ReactNode, useEffect, useSyncExternalStore } from 'react';

export interface IBookContext {
    readBooks: Book[];
    setReadBooks: React.Dispatch<React.SetStateAction<Book[]>>;
    wishlist: Book[];
    setWishlist: React.Dispatch<React.SetStateAction<Book[]>>;
}

export const BooksContext = createContext<IBookContext>({
    readBooks:[],
    setReadBooks: () => {},
    wishlist: [],
    setWishlist: () => {}

});

const BOOKS_STORAGE_KEY = 'book-vibe-books';

interface BooksState {
    readBooks: Book[];
    wishlist: Book[];
}

const EMPTY_BOOKS_STATE: BooksState = { readBooks: [], wishlist: [] };

// A book (by bookId) must never appear twice in the same list. Applied on
// load and on every write, so duplicates stored by older builds are
// cleaned up instead of being rendered (and re-persisted) forever.
export const dedupeBooksById = (books: Book[]): Book[] => {
    const seenBookIds = new Set<number>();
    return books.filter((book) => {
        if (seenBookIds.has(book.bookId)) return false;
        seenBookIds.add(book.bookId);
        return true;
    });
};

// Cached snapshot for useSyncExternalStore: reparsing localStorage on
// every read would return a new object each time and loop forever.
let cachedRawValue: string | null | undefined;
let cachedSnapshot: BooksState = EMPTY_BOOKS_STATE;

const parseStoredBooks = (rawValue: string | null): BooksState => {
    if (!rawValue) return EMPTY_BOOKS_STATE;
    try {
        const parsedBooks = JSON.parse(rawValue) as Partial<BooksState>;
        return {
            readBooks: dedupeBooksById(
                Array.isArray(parsedBooks.readBooks) ? parsedBooks.readBooks : []
            ),
            wishlist: dedupeBooksById(
                Array.isArray(parsedBooks.wishlist) ? parsedBooks.wishlist : []
            ),
        };
    } catch {
        return EMPTY_BOOKS_STATE;
    }
};

const getStoredBooksSnapshot = (): BooksState => {
    let rawValue: string | null = null;
    try {
        rawValue = window.localStorage.getItem(BOOKS_STORAGE_KEY);
    } catch {
        rawValue = null;
    }
    if (rawValue !== cachedRawValue) {
        cachedRawValue = rawValue;
        cachedSnapshot = parseStoredBooks(rawValue);
    }
    return cachedSnapshot;
};

const getServerBooksSnapshot = (): BooksState => EMPTY_BOOKS_STATE;

const booksListeners = new Set<() => void>();

const subscribeToBooks = (onStoreChange: () => void) => {
    booksListeners.add(onStoreChange);
    // Keep other open tabs in sync when they change the stored books.
    window.addEventListener('storage', onStoreChange);
    return () => {
        booksListeners.delete(onStoreChange);
        window.removeEventListener('storage', onStoreChange);
    };
};

const updateStoredBooks = (
    update: BooksState | ((previousBooks: BooksState) => BooksState)
) => {
    const previousBooks = getStoredBooksSnapshot();
    const updatedBooks = typeof update === 'function' ? update(previousBooks) : update;
    const nextBooks: BooksState = {
        readBooks: dedupeBooksById(updatedBooks.readBooks),
        wishlist: dedupeBooksById(updatedBooks.wishlist),
    };
    const rawValue = JSON.stringify(nextBooks);
    try {
        window.localStorage.setItem(BOOKS_STORAGE_KEY, rawValue);
    } catch (error) {
        console.error('Failed to save books to localStorage:', error);
        return;
    }
    cachedRawValue = rawValue;
    cachedSnapshot = nextBooks;
    booksListeners.forEach((listener) => listener());
};

const BooksProvider = ({ children }: { children: ReactNode }) => {

    const { readBooks, wishlist } = useSyncExternalStore(
        subscribeToBooks,
        getStoredBooksSnapshot,
        getServerBooksSnapshot
    );

    // Self-heal on mount: if an older build stored duplicates, rewrite
    // storage cleaned (loads already dedupe for display; this also fixes
    // the raw stored data itself).
    useEffect(() => {
        try {
            const rawValue = window.localStorage.getItem(BOOKS_STORAGE_KEY);
            if (!rawValue) return;
            const parsedBooks = JSON.parse(rawValue) as Partial<BooksState>;
            if (!Array.isArray(parsedBooks.readBooks) || !Array.isArray(parsedBooks.wishlist)) return;
            const cleanedBooks: BooksState = {
                readBooks: dedupeBooksById(parsedBooks.readBooks),
                wishlist: dedupeBooksById(parsedBooks.wishlist),
            };
            const hasDuplicates =
                cleanedBooks.readBooks.length !== parsedBooks.readBooks.length ||
                cleanedBooks.wishlist.length !== parsedBooks.wishlist.length;
            if (!hasDuplicates) return;
            const cleanedRawValue = JSON.stringify(cleanedBooks);
            window.localStorage.setItem(BOOKS_STORAGE_KEY, cleanedRawValue);
            cachedRawValue = cleanedRawValue;
            cachedSnapshot = cleanedBooks;
        } catch {
            return;
        }
    }, []);

    const setReadBooks: React.Dispatch<React.SetStateAction<Book[]>> = (action) => {
        updateStoredBooks((previousBooks) => ({
            readBooks: typeof action === 'function'
                ? (action as (previousState: Book[]) => Book[])(previousBooks.readBooks)
                : action,
            wishlist: previousBooks.wishlist,
        }));
    };

    const setWishlist: React.Dispatch<React.SetStateAction<Book[]>> = (action) => {
        updateStoredBooks((previousBooks) => ({
            readBooks: previousBooks.readBooks,
            wishlist: typeof action === 'function'
                ? (action as (previousState: Book[]) => Book[])(previousBooks.wishlist)
                : action,
        }));
    };

    const sharedData = {
        readBooks,
        setReadBooks,
        wishlist,
        setWishlist
    }

    return (
        <BooksContext.Provider value={sharedData}>
            {children}
        </BooksContext.Provider>
    );
};

export default BooksProvider;
