const Wishlist = require("../Model/wishlistModel");

const addToWishlist = async (req, res) => {
  try {
    // Handle nested bookId properly
    const bookId =
      typeof req.body.bookId === "object"
        ? req.body.bookId.bookId
        : req.body.bookId;

    const userId = req.user._id;

    if (!bookId) {
      return res
        .status(400)
        .json({ success: false, message: "bookId is required" });
    }

    const exists = await Wishlist.findOne({ userId, bookId });
    if (exists) {
      return res
        .status(400)
        .json({ success: false, message: "Already in wishlist" });
    }

    const newItem = new Wishlist({ userId, bookId });
    await newItem.save();

    return res
      .status(200)
      .json({ success: true, message: "Book added to wishlist" });
  } catch (error) {
    console.error("Wishlist Error:", error);
    return res
      .status(500)
      .json({ success: false, message: "Server error", error });
  }
};

const getWishlist = async (req, res) => {
  const userId = req.user._id;
  try {
    const wishlist = await Wishlist.find({ userId }).populate("bookId");
    res.status(200).json({
      success: true,
      data: wishlist,
      message: "Wishlist fetched successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Internal server error !",
    });
  }
};

const removeFromWishlist = async (req, res) => {
  const { bookId } = req.body;
  const userId = req.user._id;

  try {
    await Wishlist.findOneAndDelete({ userId, bookId });
    res.status(200).json({
      success: true,
      message: "Book removed from wishlist",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Internal server error !",
    });
  }
};

const countWishlist = async (req, res) => {
  const userId = req.user._id;

  try {
    const count = await Wishlist.countDocuments({ userId });
    res.status(200).json({
      success: true,
      data: { count },
      message: "Wishlist count fetched successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Internal server error !",
    });
  }
};

module.exports = {
  addToWishlist,
  getWishlist,
  removeFromWishlist,
  countWishlist,
};
