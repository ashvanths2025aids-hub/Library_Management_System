
import { useState } from 'react';

function NewBook(props) {

    const [bookId, setBookId] = useState("");
    const [bookName, setBookName] = useState("");
    const [author, setAuthor] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();

        const book = {
            bookId: bookId,
            bookName: bookName,
            author: author
        };

        props.addNewBook(book);

        setBookId("");
        setBookName("");
        setAuthor("");
    };

    return (
        <div>

            <h2>Add New Book</h2>

            <form onSubmit={handleSubmit}>

                <input
                    type="text"
                    placeholder="Book ID"
                    value={bookId}
                    onChange={(e) => setBookId(e.target.value)}
                />

                <input
                    type="text"
                    placeholder="Book Name"
                    value={bookName}
                    onChange={(e) => setBookName(e.target.value)}
                />

                <input
                    type="text"
                    placeholder="Author Name"
                    value={author}
                    onChange={(e) => setAuthor(e.target.value)}
                />

                <button type="submit">Add Book</button>

            </form>

        </div>
    );
}

export default NewBook;
