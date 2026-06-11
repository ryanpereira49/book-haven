const mongoose = require('mongoose');
const { Schema } = mongoose;

const bookSchema = new Schema({
  title: { type: String, required: true },
  author: { type: String, required: true },
  publisher: { type: String },
  overview: { type: String },
  isbn_13: { type: String, required: true, unique: true, index: true },
  isbn_10: { type: String },
  page_count: { type: String },
  price: { type: Number, required: true },
  category: { type: String, index: true },
  image_sm: { type: String },
  image_lg: { type: String }
});

const BookModel = mongoose.model('Book', bookSchema);

module.exports = BookModel;
