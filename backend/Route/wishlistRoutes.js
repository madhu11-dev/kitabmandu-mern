const { authGuard } = require("../Middleware/authGuard");
const wishlistController = require("../Controller/wishlistController");

const router = require("express").Router();

router.post("/add", authGuard, wishlistController.addToWishlist);
router.get("/view", authGuard, wishlistController.getWishlist);
router.post("/remove", authGuard, wishlistController.removeFromWishlist);
router.get("/count", authGuard, wishlistController.countWishlist);

module.exports = router;
