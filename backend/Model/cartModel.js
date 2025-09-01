const mongoose = require("mongoose");

const addToCart = mongoose.Schema(
  {
    bookId: {
      ref: "book",
      type: String,
    },
    quantity: Number,
    userId: String,
  },
  {
    timestamps: true,
  }
);

const addToCartModel = mongoose.model("cart", addToCart);

module.exports = addToCartModel;
