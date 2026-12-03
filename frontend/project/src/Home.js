import { useState, useEffect } from 'react';
import axios from 'axios';

function Home() {

    const [books, setBooks] = useState([]);

    const getBooks = async () => {
        const res = await axios.get("http://localhost:3500/books");
        setBooks(res.data.books);
    };

    useEffect(() => {
        getBooks();
    }, []);

    // DELETE BOOK
    const deleteBook = async (id) => {

        await axios.delete("http://localhost:3500/deleteBook/" + id);

        alert("Book Deleted Successfully!");

        getBooks();
    };

    // EDIT BOOK
    const editBook = async (book) => {

        let name = prompt("Enter Book Name", book.bookName);

        let author = prompt("Enter Author Name", book.author);

        if (name && author) {

            await axios.put("http://localhost:3500/updateBook/" + book._id, {
                bookId: book.bookId,
                bookName: name,
                author: author
            });

            alert("Book Updated Successfully!");

            getBooks();
        }
    };

    return (
        <div className="container">

            <h2>Book Details</h2>

            <table>

                <thead>
                    <tr>
                        <th>Book ID</th>
                        <th>Book Name</th>
                        <th>Author</th>
                        <th>Edit</th>
                        <th>Delete</th>
                    </tr>
                </thead>

                <tbody>

                    {books.length === 0 ? (

                        <tr>
                            <td colSpan="5">No Books Available</td>
                        </tr>

                    ) : (

                        books.map((book) => (

                            <tr key={book._id}>

                                <td>{book.bookId}</td>
                                <td>{book.bookName}</td>
                                <td>{book.author}</td>

                                <td>
                                    <button onClick={() => editBook(book)}>
                                        Edit
                                    </button>
                                </td>

                                <td>
                                    <button
                                        className="delete"
                                        onClick={() => deleteBook(book._id)}
                                    >
                                        Delete
                                    </button>
                                </td>

                            </tr>

                        ))

                    )}

                </tbody>

            </table>

        </div>
    );
}

export default Home;