const User = require("../models/User");
const Book = require("../models/Book");

const add = async (req, res) => {
  const { product } = req.body;
  if (!product) {
    return res.status(400).json({ error: "Product ISBN is required" });
  }

  try {
    const user = await User.findOneAndUpdate(
      { _id: req.user.id },
      { $addToSet: { wishlist: product } },
      { new: true }
    );
    if (!user) return res.status(404).json({ error: "User not found" });
    res.json({ success: "Added to wishlist" });
  } catch (error) {
    console.error('[Wishlist] Add error:', error.message);
    res.status(500).json({ error: 'Internal server error' });
  }
};

const remove = async (req, res) => {
  const { product } = req.body;
  if (!product) {
    return res.status(400).json({ error: "Product ISBN is required" });
  }

  try {
    const user = await User.findOneAndUpdate(
      { _id: req.user.id },
      { $pull: { wishlist: product } },
      { new: true }
    );
    if (!user) return res.status(404).json({ error: "User not found" });

    const books = await Book.find({
      isbn_13: { $in: user.wishlist }
    });
    res.json(books);
  } catch (error) {
    console.error('[Wishlist] Remove error:', error.message);
    res.status(500).json({ error: 'Internal server error' });
  }
};

const load = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ error: "User not found" });

    const books = await Book.find({
      isbn_13: { $in: user.wishlist }
    });

    res.json(books);
  } catch (error) {
    console.error('[Wishlist] Load error:', error.message);
    res.status(500).json({ error: 'Internal server error' });
  }
};

module.exports = {
  add,
  remove,
  load
};
