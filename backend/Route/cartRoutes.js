const router = require("express").Router();
const cartController = require("../Controller/cartControllers");
const { authGuard } = require("../Middleware/authGuard");

router.post("/addtocart", authGuard, cartController.addToCartController);
router.get("/countAddToCartBook", authGuard, cartController.countAddToCartBook);
router.get("/view-cart-book", authGuard, cartController.addToCartViewBook);
router.post("/update-cart-book", authGuard, cartController.updateAddToCartBook);
router.post("/delete-cart-book", authGuard, cartController.deleteAddToCartBook);

// Exporting the routes
module.exports = router;
