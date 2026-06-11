const mongoose = require('mongoose');
const { Schema } = mongoose;

const bookminiSchema = new Schema({
  title: { type: String, required: true },
  author: { type: String, required: true },
  isbn_13: { type: String, required: true, unique: true, index: true },
  isbn_10: { type: String },
  price: { type: Number, required: true },
  category: { type: String, index: true },
  image_sm: { type: String }
});

const BookminiModel = mongoose.model('BookMini', bookminiSchema);

module.exports = BookminiModel;
