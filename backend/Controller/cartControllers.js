const addToCartModel = require("../Model/cartModel");

const addToCartController = async (req, res) => {
  try {
    const { bookId } = req?.body;
    const currentUser = req.userId;

    const isBookAvailable = await addToCartModel.findOne({
      bookId,
      userId: currentUser,
    });

    if (isBookAvailable) {
      return res.json({
        message: "Already exists in the cart",
        success: false,
        error: true,
      });
    }

    const payload = {
      bookId,
      quantity: 1,
      userId: currentUser,
    };

    const newAddToCart = new addToCartModel(payload);
    const saveProduct = await newAddToCart.save();

    return res.json({
      data: saveProduct,
      message: "Book added to Cart",
      success: true,
      error: false,
    });
  } catch (err) {
    res.json({
      message: err?.message || err,
      error: true,
      success: false,
    });
  }
};

const addToCartViewBook = async (req, res) => {
  try {
    const currentUser = req.userId;

    const allBooks = await addToCartModel
      .find({
        userId: currentUser,
      })
      .populate("bookId");

    res.json({
      data: allBooks,
      success: true,
      error: false,
    });
  } catch (err) {
    res.json({
      message: err.message || err,
      error: true,
      success: false,
    });
  }
};
const countAddToCartBook = async (req, res) => {
  try {
    const userId = req.userId;

    const count = await addToCartModel.countDocuments({
      userId: userId,
    });

    res.json({
      data: {
        count: count,
      },
      message: "ok",
      error: false,
      success: true,
    });
  } catch (error) {
    res.json({
      message: error.message || error,
      error: false,
      success: false,
    });
  }
};

const deleteAddToCartBook = async (req, res) => {
  try {
    const currentUserId = req.userId;
    const addToCartBookId = req.body._id;

    const deleteBook = await addToCartModel.deleteOne({ _id: addToCartBookId });

    res.json({
      message: "Book Deleted From Cart",
      error: false,
      success: true,
      data: deleteBook,
    });
  } catch (err) {
    res.json({
      message: err?.message || err,
      error: true,
      success: false,
    });
  }
};

const updateAddToCartBook = async (req, res) => {
  try {
    const currentUserId = req.userId;
    const addToCartBookId = req?.body?._id;

    const qty = req.body.quantity;

    const updateBook = await addToCartModel.updateOne(
      { _id: addToCartBookId },
      {
        ...(qty && { quantity: qty }),
      }
    );

    res.json({
      message: "Book Updated In Cart",
      data: updateBook,
      error: false,
      success: true,
    });
  } catch (err) {
    res.json({
      message: err?.message || err,
      error: true,
      success: false,
    });
  }
};

module.exports = {
  addToCartController,
  addToCartViewBook,
  countAddToCartBook,
  deleteAddToCartBook,
  updateAddToCartBook,
};
