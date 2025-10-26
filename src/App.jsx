import React, { useState, useEffect } from "react";
import "./App.css";
import Book from "./Components/Book.jsx";
import AddBookModal from "./Components/AddBookModal";

function App() {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [filterYear, setFilterYear] = useState("");
    const [books, setBooks] = useState(() => {
        const savedBooks = localStorage.getItem("books");
        return savedBooks ? JSON.parse(savedBooks) : [];
    });
    const [bookToEdit, setBookToEdit] = useState(null);

    useEffect(() => {
        localStorage.setItem("books", JSON.stringify(books));
    }, [books]);

    const handleAddBook = (newBook) => {
        if (bookToEdit) {
            // Update existing book
            setBooks((prevBooks) =>
                prevBooks.map((book) =>
                    book.id === bookToEdit.id ? { ...book, ...newBook } : book
                )
            );
        } else {
            // Add new book
            setBooks((prevBooks) => [
                ...prevBooks,
                { ...newBook, id: Date.now(), selected: false },
            ]);
        }
    };

    const handleSelectBook = (id) => {
        setBooks((prevBooks) =>
            prevBooks.map((book) =>
                book.id === id
                    ? { ...book, selected: !book.selected }
                    : { ...book, selected: false }
            )
        );
    };

    const handleDeleteBook = () => {
        setBooks((prevBooks) => {
            const remainingBooks = prevBooks.filter((book) => !book.selected);

            if (
                filterYear &&
                !remainingBooks.some((book) => book.year === filterYear)
            ) {
                setFilterYear("");
            }

            return remainingBooks;
        });
    };

    return (
        <div id='app-container'>
            <div className={`app-content ${isModalOpen ? "blur" : ""}`}>
                <header>
                    <h1>Reagan Book Catalog</h1>
                </header>

                <main className='content'>
                    <div className='left-column'>
                        <div className='filter-container'>
                            <label htmlFor='yearFilter'>
                                Filter by Publication Year:{" "}
                            </label>
                            <select
                                id='yearFilter'
                                value={filterYear || ""}
                                onChange={(e) => setFilterYear(e.target.value)}>
                                <option value=''>All Years</option>
                                {[
                                    ...new Set(
                                        books
                                            .map((book) => book.year)
                                            .filter(Boolean)
                                    ),
                                ].map((year) => (
                                    <option
                                        key={year}
                                        value={year}>
                                        {year}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div className='button-row'>
                            <button
                                className='add-button'
                                onClick={() => setIsModalOpen(true)}>
                                + Add
                            </button>
                            <button
                                className='update-button'
                                onClick={() => {
                                    const selectedBook = books.find(
                                        (book) => book.selected
                                    );
                                    if (selectedBook) {
                                        setBookToEdit(selectedBook);
                                        setIsModalOpen(true);
                                    }
                                }}>
                                Edit
                            </button>
                            <button
                                className='delete-button'
                                onClick={handleDeleteBook}>
                                Delete
                            </button>
                        </div>
                    </div>

                    <div className='books-container'>
                        {books
                            .filter(
                                (book) =>
                                    !filterYear || book.year === filterYear
                            )
                            .map((book) => (
                                <Book
                                    key={book.id}
                                    image={book.url}
                                    title={book.title}
                                    author={book.author}
                                    selected={book.selected}
                                    onSelect={() => handleSelectBook(book.id)}
                                />
                            ))}
                    </div>
                </main>

                <footer>
                    <p>© 2025 Reagan Book Catalog</p>
                </footer>
            </div>

            {isModalOpen && (
                <AddBookModal
                    isOpen={isModalOpen}
                    onClose={() => {
                        setIsModalOpen(false);
                        setBookToEdit(null);
                    }}
                    onAddBook={handleAddBook}
                    bookToEdit={bookToEdit}
                />
            )}
        </div>
    );
}

export default App;
