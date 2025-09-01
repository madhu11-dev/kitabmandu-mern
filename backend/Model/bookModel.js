const mongoose = require("mongoose");

const bookSchema = new mongoose.Schema({
  bookName: {
    type: String,
    required: true,
  },
  bookPrice: {
    type: Number,
    required: true,
  },
  category: {
    type: String,
    required: true,
  },

  bookDescription: {
    type: String,
    required: true,
    maxLength: 500,
  },
  bookImage: {
    type: String,
    required: true,
  },
  sellingPrice: {
    type: Number,
    required: true,
  },
  createdAt: {
    type: Date,
    default: Date.now(),
  },
});
const Book = mongoose.model("book", bookSchema);

module.exports = Book;
