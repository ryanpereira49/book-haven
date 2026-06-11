const BookMini = require("../models/BookMini");
const Book = require("../models/Book");

const books = async (req, res) => {
  try {
    const books = await BookMini.find({});
    res.json(books);
  } catch (error) {
    console.error('[Book] List error:', error.message);
    res.status(500).json({ error: 'Internal server error' });
  }
};

const details = async (req, res) => {
  const { isbn } = req.body;
  if (!isbn) {
    return res.status(400).json({ error: "ISBN is required" });
  }

  try {
    const book = await Book.findOne({ isbn_13: isbn });
    if (!book) {
      return res.status(404).json({ error: "Book not found" });
    }
    res.status(200).json(book);
  } catch (error) {
    console.error('[Book] Details error:', error.message);
    res.status(500).json({ error: 'Internal server error' });
  }
};

const recommendation = async (req, res) => {
  const { category, isbn } = req.body;
  if (!category || !isbn) {
    return res.status(400).json({ error: "Category and ISBN are required" });
  }

  try {
    const book = await BookMini.aggregate([
      { $match: { category, isbn_13: { $ne: isbn } } },
      { $sample: { size: 6 } }
    ]);
    res.json(book);
  } catch (error) {
    console.error('[Book] Recommendation error:', error.message);
    res.status(500).json({ error: 'Internal server error' });
  }
};

module.exports = {
  books,
  details,
  recommendation
};
