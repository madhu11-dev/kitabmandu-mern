const router = require("express").Router();
const bookController = require("../Controller/bookControllers");
const { authGuard, adminGuard } = require("../Middleware/authGuard");

router.post("/create", bookController.createBook);

//fetch all books
router.get("/get_all_books", bookController.getAllBooks);

//fetch single book
router.get("/get_single_book/:id", authGuard, bookController.getSingleBook);

//delete book
router.delete("/delete_book/:id", adminGuard, bookController.deleteBook);

// update book
router.put("/update_book/:id", adminGuard, bookController.updateBook);

router.get("/get-categoryBook", authGuard, bookController.getCategoryBook);
router.post("/category-book", authGuard, bookController.getCategoryWiseBook);
router.post("/book-details", authGuard, bookController.getBookDetails);
router.get("/search", authGuard, bookController.searchBook);
router.post("/filter-book", authGuard, bookController.filterBookController);

module.exports = router;
