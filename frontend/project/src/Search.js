import { useState } from 'react';
import axios from 'axios';

function Search() {

    const [bookId, setBookId] = useState("");
    const [book, setBook] = useState(null);
    const [message, setMessage] = useState("");

    const searchBook = async () => {

        try {
            const res = await axios.get("http://localhost:3500/books");

            const result = res.data.books.find(
                (b) => b.bookId === bookId
            );

            if (result) {
                setBook(result);
                setMessage("");
            }
            else {
                setBook(null);
                setMessage("Book Not Found!");
            }

        }
        catch (error) {
            setBook(null);
            setMessage("Error searching book!");
        }
    };

    return (
        <div>

            <h2>Search Book</h2>

            <input
                type="text"
                placeholder="Enter Book ID"
                value={bookId}
                onChange={(e) => setBookId(e.target.value)}
            />

            <button onClick={searchBook}>
                Search
            </button>

            {book && (
                <div>
                    <h3>Book Found!</h3>
                    <p>Book ID: {book.bookId}</p>
                    <p>Book Name: {book.bookName}</p>
                    <p>Author: {book.author}</p>
                </div>
            )}

            <h3>{message}</h3>

        </div>
    );
}

export default Search;