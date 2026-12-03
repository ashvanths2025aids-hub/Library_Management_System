const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const Book = require("./models/Book");

const app = express();

app.use(express.json());
app.use(cors());

mongoose.connect("mongodb://127.0.0.1:27017/libraryDB")
.then(() => {
    console.log("DB connection successful");

    app.listen(3500, () => {
        console.log("Server running on PORT 3500");
    });
})
.catch((err) => {
    console.log(err);
});

// ADD BOOK
app.post("/newBook", async (req, res) => {
    try {
        const book = new Book(req.body);
        await book.save();

        res.json({ message: "Book added successfully" });
    }
    catch (err) {
        res.status(500).json({ message: "Error adding book" });
    }
});

// DISPLAY BOOKS
app.get("/books", async (req, res) => {
    try {
        const books = await Book.find();
        res.json({ books: books });
    }
    catch (err) {
        res.status(500).json({ message: "Error fetching books" });
    }
});

// EDIT BOOK
app.put("/updateBook/:id", async (req, res) => {
    try {
        await Book.findByIdAndUpdate(req.params.id, req.body);

        res.json({ message: "Book updated successfully" });
    }
    catch (err) {
        res.status(500).json({ message: "Error updating book" });
    }
});

// DELETE BOOK
app.delete("/deleteBook/:id", async (req, res) => {
    try {
        await Book.findByIdAndDelete(req.params.id);

        res.json({ message: "Book deleted successfully" });
    }
    catch (err) {
        res.status(500).json({ message: "Error deleting book" });
    }
});