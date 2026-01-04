const express = require("express");
const router = express.Router();
const Book = require("./models/Book");

router.post("/books/init", async (req, res) => {
  try {
    const books = await Book.insertMany([
      {
        title: "Atomic Habits",
        author: "James Clear",
        category: "Self Help",
        publishedYear: 2018,
        availableCopies: 10
      },
      {
        title: "Clean Code",
        author: "Robert C. Martin",
        category: "Programming",
        publishedYear: 2008,
        availableCopies: 5
      },
      {
        title: "Deep Work",
        author: "Cal Newport",
        category: "Productivity",
        publishedYear: 2016,
        availableCopies: 7
      },
      {
        title: "Think Like a Monk",
        author: "Jay Shetty",
        category: "Motivation",
        publishedYear: 2020,
        availableCopies: 6
      },
      {
        title: "The Alchemist",
        author: "Paulo Coelho",
        category: "Fiction",
        publishedYear: 2014,
        availableCopies: 4
      },
      {
        title: "Eloquent JavaScript",
        author: "Marijn Haverbeke",
        category: "Programming",
        publishedYear: 2018,
        availableCopies: 8
      },
      {
        title: "Rich Dad Poor Dad",
        author: "Robert Kiyosaki",
        category: "Finance",
        publishedYear: 2017,
        availableCopies: 9
      }
    ]);
    res.status(201).json(books);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

router.get("/books", async (req, res) => {
  const books = await Book.find();
  res.json(books);
});

router.get("/books/category/:category", async (req, res) => {
  const books = await Book.find({ category: req.params.category });
  res.json(books);
});

router.get("/books/after/2015", async (req, res) => {
  const books = await Book.find({ publishedYear: { $gt: 2015 } });
  res.json(books);
});

router.put("/books/:id/copies", async (req, res) => {
  const { change } = req.body;
  const book = await Book.findById(req.params.id);
  if (!book) return res.status(404).json({ error: "Book not found" });
  if (book.availableCopies + change < 0)
    return res.status(400).json({ error: "Negative stock not allowed" });
  book.availableCopies += change;
  await book.save();
  res.json(book);
});

router.put("/books/:id/category", async (req, res) => {
  const book = await Book.findByIdAndUpdate(
    req.params.id,
    { category: req.body.category },
    { new: true }
  );
  if (!book) return res.status(404).json({ error: "Book not found" });
  res.json(book);
});

router.delete("/books/:id", async (req, res) => {
  const book = await Book.findById(req.params.id);
  if (!book) return res.status(404).json({ error: "Book not found" });
  if (book.availableCopies !== 0)
    return res.status(400).json({ error: "Book has available copies" });
  await book.deleteOne();
  res.json({ message: "Book deleted successfully" });
});

module.exports = router;
