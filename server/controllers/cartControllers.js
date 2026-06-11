const BookMini = require("../models/BookMini");
const User = require("../models/User");

const fetch = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ error: "User not found" });
    res.json(user.cart);
  } catch (error) {
    console.error('[Cart] Fetch error:', error.message);
    res.status(500).json({ error: 'Internal server error' });
  }
};

const loadCart = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ error: "User not found" });

    const isbns = user.cart.map((item) => item.product);
    const books = await BookMini.find({ isbn_13: { $in: isbns } });

    const booksWithQuantity = books.map((book) => {
      const cartItem = user.cart.find((item) => item.product === book.isbn_13);
      return {
        ...book._doc,
        quantity: cartItem ? cartItem.quantity : 0,
      };
    });

    res.status(200).json(booksWithQuantity);
  } catch (error) {
    console.error('[Cart] LoadCart error:', error.message);
    res.status(500).json({ error: 'Internal server error' });
  }
};

const add = async (req, res) => {
  try {
    const { product } = req.body;
    if (!product) {
      return res.status(400).json({ error: "Product ISBN is required" });
    }

    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ error: "User not found" });

    const existingItem = user.cart.find((item) => item.product === product);

    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      user.cart.push({ product, quantity: 1 });
    }

    await user.save();
    res.json({ success: "Added to Cart" });
  } catch (error) {
    console.error('[Cart] Add error:', error.message);
    res.status(500).json({ error: 'Internal server error' });
  }
};

const remove = async (req, res) => {
  try {
    const { product } = req.body;
    if (!product) {
      return res.status(400).json({ error: "Product ISBN is required" });
    }

    const user = await User.findByIdAndUpdate(
      req.user.id,
      { $pull: { cart: { product } } },
      { new: true }
    );

    if (!user) return res.status(404).json({ error: "User not found" });
    res.json({ success: "Removed from Cart" });
  } catch (error) {
    console.error('[Cart] Remove error:', error.message);
    res.status(500).json({ error: 'Internal server error' });
  }
};

const increment = async (req, res) => {
  try {
    const { product } = req.body;
    if (!product) {
      return res.status(400).json({ error: "Product ISBN is required" });
    }

    const user = await User.findOneAndUpdate(
      { _id: req.user.id, 'cart.product': product },
      { $inc: { 'cart.$.quantity': 1 } },
      { new: true }
    );

    if (!user) return res.status(404).json({ error: "User or cart item not found" });

    const isbns = user.cart.map((item) => item.product);
    const books = await BookMini.find({ isbn_13: { $in: isbns } });

    const booksWithQuantity = books.map((book) => {
      const cartItem = user.cart.find((item) => item.product === book.isbn_13);
      return {
        ...book._doc,
        quantity: cartItem ? cartItem.quantity : 0,
      };
    });

    res.status(200).json(booksWithQuantity);
  } catch (error) {
    console.error('[Cart] Increment error:', error.message);
    res.status(500).json({ error: 'Internal server error' });
  }
};

const decrement = async (req, res) => {
  try {
    const { product } = req.body;
    if (!product) {
      return res.status(400).json({ error: "Product ISBN is required" });
    }

    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ error: "User not found" });

    const item = user.cart.find((item) => item.product === product);
    if (!item) {
      return res.status(404).json({ error: "Cart item not found" });
    }

    if (item.quantity <= 1) {
      user.cart = user.cart.filter((item) => item.product !== product);
    } else {
      item.quantity -= 1;
    }

    await user.save();

    const isbns = user.cart.map((item) => item.product);
    const books = await BookMini.find({ isbn_13: { $in: isbns } });

    const booksWithQuantity = books.map((book) => {
      const cartItem = user.cart.find((item) => item.product === book.isbn_13);
      return {
        ...book._doc,
        quantity: cartItem ? cartItem.quantity : 0,
      };
    });

    res.status(200).json(booksWithQuantity);
  } catch (error) {
    console.error('[Cart] Decrement error:', error.message);
    res.status(500).json({ error: 'Internal server error' });
  }
};

module.exports = {
  fetch,
  loadCart,
  add,
  remove,
  increment,
  decrement,
};
