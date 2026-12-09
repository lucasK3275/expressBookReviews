const express = require('express');
const axios = require('axios');
let books = require("./booksdb.js");
let isValid = require("./auth_users.js").isValid;
let users = require("./auth_users.js").users;
const public_users = express.Router();


public_users.post("/register", (req,res) => {
  //Write your code here
  return res.status(300).json({message: "Yet to be implemented"});
});
// Internal endpoint used by Axios requests
public_users.get('/_data/books', function (req, res) {
    return res.status(200).json(books);
});
// Get the book list available in the shop
public_users.get('/', async function (req, res) {
    try {
        const response = await axios.get('http://localhost:5000/_data/books');
        return res.status(200).json(response.data);
    } catch (error) {
        return res.status(500).json({
            message: "Error retrieving books"
        });
    }
});
// Internal endpoint for retrieving a book by ISBN
public_users.get('/_data/isbn/:isbn', function (req, res) {
    const isbn = req.params.isbn;

    if (books[isbn]) {
        return res.status(200).json(books[isbn]);
    }

    return res.status(404).json({
        message: "Book not found"
    });
});
// Get book details based on ISBN
public_users.get('/isbn/:isbn', async function (req, res) {
    const isbn = req.params.isbn;

    try {
        const response = await axios.get(
            `http://localhost:5000/_data/isbn/${isbn}`
        );
        return res.status(200).json(response.data);
    } catch (error) {
        if (error.response && error.response.status === 404) {
            return res.status(404).json({
                message: "Book not found"
            });
        }

        return res.status(500).json({
            message: "Error retrieving book details"
        });
    }
});
 // Internal endpoint for retrieving books by author
public_users.get('/_data/author/:author', function (req, res) {
    const author = req.params.author.toLowerCase();
    const booksByAuthor = [];

    Object.keys(books).forEach((isbn) => {
        if (books[isbn].author.toLowerCase() === author) {
            booksByAuthor.push({
                isbn: isbn,
                ...books[isbn]
            });
        }
    });

    if (booksByAuthor.length > 0) {
        return res.status(200).json(booksByAuthor);
    }

    return res.status(404).json({
        message: "No books found for this author"
    });
}); 
// Get book details based on author
public_users.get('/author/:author', async function (req, res) {
    const author = req.params.author;

    try {
        const response = await axios.get(
            `http://localhost:5000/_data/author/${encodeURIComponent(author)}`
        );
        return res.status(200).json(response.data);
    } catch (error) {
        if (error.response && error.response.status === 404) {
            return res.status(404).json({
                message: "No books found for this author"
            });
        }

        return res.status(500).json({
            message: "Error retrieving books by author"
        });
    }
});
// Internal endpoint for retrieving books by title
public_users.get('/_data/title/:title', function (req, res) {
    const title = req.params.title.toLowerCase();
    const booksByTitle = [];

    Object.keys(books).forEach((isbn) => {
        if (books[isbn].title.toLowerCase() === title) {
            booksByTitle.push({
                isbn: isbn,
                ...books[isbn]
            });
        }
    });

    if (booksByTitle.length > 0) {
        return res.status(200).json(booksByTitle);
    }

    return res.status(404).json({
        message: "No books found with this title"
    });
});
// Get all books based on title
public_users.get('/title/:title', async function (req, res) {
    const title = req.params.title;

    try {
        const response = await axios.get(
            `http://localhost:5000/_data/title/${encodeURIComponent(title)}`
        );
        return res.status(200).json(response.data);
    } catch (error) {
        if (error.response && error.response.status === 404) {
            return res.status(404).json({
                message: "No books found with this title"
            });
        }

        return res.status(500).json({
            message: "Error retrieving books by title"
        });
    }
});

//  Get book review
public_users.get('/review/:isbn', function (req, res) {
    const isbn = req.params.isbn;

    if (books[isbn]) {
        const reviews = books[isbn].reviews;

        if (Object.keys(reviews).length > 0) {
            return res.status(200).json(reviews);
        }

        return res.status(200).json({
            message: "No reviews found for this book."
        });
    }

    return res.status(404).json({
        message: "Book not found"
    });
});

module.exports.general = public_users;
