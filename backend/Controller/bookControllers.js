const path = require("path");

const bookModel = require("../Model/bookModel");
const fs = require("fs"); //filesystem

const createBook = async (req, res) => {
  //Destructing the body data
  const { bookName, bookPrice, category, bookDescription, sellingPrice } =
    req.body;

  //validation
  if (
    !bookName ||
    !bookPrice ||
    !category ||
    !bookDescription ||
    !sellingPrice
  ) {
    return res.status(400).json({
      success: false,
      message: "Please enter all the fields",
    });
  }

  // validate if there is image
  if (!req.files || !req.files.bookImage) {
    return res.status(400).json({
      success: false,
      message: "Image not found",
    });
  }

  const { bookImage } = req.files;

  //upload image
  // 1. generate new image name(abc.png)=>(234444-abc.png)
  const imageName = `${Date.now()}-${bookImage.name}`;

  // 2. Make a upload path (/path/upload-directory)
  const imageUploadPath = path.join(__dirname, `../public/books/${imageName}`);
  try {
    await bookImage.mv(imageUploadPath);

    //save to database
    const newbook = new bookModel({
      bookName: bookName,
      bookPrice: bookPrice,
      category: category,
      bookDescription: bookDescription,
      sellingPrice: sellingPrice,
      bookImage: imageName,
    });
    const book = await newbook.save();

    res.status(201).json({
      success: true,
      message: "Book created successfully",
      data: book,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      success: false,
      message: "Internal server error! ",
      error: error,
    });
  }
};

const getAllBooks = async (req, res) => {
  //try catch
  try {
    const allBooks = await bookModel.find({});
    res.status(201).json({
      success: true,
      message: "Books fetched successfully",
      books: allBooks,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error,
    });
  }
};

const getSingleBook = async (req, res) => {
  //get book id from url
  const bookId = req.params.id;

  //find
  try {
    const book = await bookModel.findById(bookId);

    if (!book) {
      res.status(400).json({
        success: false,
        message: "Book not found",
      });
    }
    res.status(201).json({
      success: true,
      message: "Book fetched !",
      book: book,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error,
    });
  }
};

const getBookDetails = async (req, res) => {
  try {
    const { bookId } = req.body;

    const book = await bookModel.findById(bookId);

    res.json({
      data: book,
      message: "Ok",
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

const getCategoryWiseBook = async (req, res) => {
  try {
    const { category } = req.body;
    const book = await bookModel.find({ category });

    res.json({
      data: book,
      message: "Book",
      success: true,
      error: false,
    });
  } catch (err) {
    res.status(400).json({
      message: err.message || err,
      error: true,
      success: false,
    });
  }
};

const getCategoryBook = async (req, res) => {
  try {
    const bookCategory = await bookModel.distinct("category");

    console.log("category", bookCategory);

    //array to store one product from each category
    const bookByCategory = [];

    for (const category of bookCategory) {
      const book = await bookModel.findOne({ category });

      if (book) {
        bookByCategory.push(book);
      }
    }

    res.json({
      message: "category product",
      data: bookByCategory,
      success: true,
      error: false,
    });
  } catch (err) {
    res.status(400).json({
      message: err.message || err,
      error: true,
      success: false,
    });
  }
};

const filterBookController = async (req, res) => {
  try {
    const categoryList = req?.body?.category || [];

    const book = await bookModel.find({
      category: {
        $in: categoryList,
      },
    });

    res.json({
      data: book,
      message: "Book",
      error: false,
      success: true,
    });
  } catch (err) {
    res.json({
      message: err.message || err,
      error: true,
      success: false,
    });
  }
};

const updateBook = async (req, res) => {
  try {
    //if there is image
    if (req.files && req.files.bookImage) {
      // destructing
      const { bookImage } = req.files;

      //upload image to /public/products folder
      // 1. generate new image name(abc.png)=>(234444-abc.png)
      const imageName = `${Date.now()}-${bookImage.name}`;

      // 2. Make a upload path (/path/upload-directory)
      const imageUploadPath = path.join(
        __dirname,
        `../public/books/${imageName}`
      );

      //move to folder
      await bookImage.mv(imageUploadPath);

      req.body.bookImage = imageName; // image uploaded (generated name)

      // if image is uploaded and req.body is assigned
      if (req.body.bookImage) {
        //find existing  by id
        const existingBook = await bookModel.findById(req.params.id);
        if (!existingBook) {
          return res.status(404).json({
            success: false,
            message: "Book not found",
          });
        }
        //searching in the directory
        const oldImagePath = path.join(
          __dirname,
          `../public/books/${existingBook.bookImage}`
        );

        //delete from file system
        fs.unlinkSync(oldImagePath);
      }
    }
    //update  data
    const updatedBook = await bookModel.findByIdAndUpdate(
      req.params.id,
      req.body
    );
    res.status(201).json({
      success: true,
      message: "Book updated successfully",
      product: updatedBook,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error,
    });
  }
};

const searchBook = async (req, res) => {
  try {
    const query = req.query.q;

    const regex = new RegExp(query, "i", "g");

    const book = await bookModel.find({
      $or: [
        {
          bookName: regex,
        },
        {
          category: regex,
        },
      ],
    });

    res.json({
      data: book,
      message: "Search Book list",
      error: false,
      success: true,
    });
  } catch (err) {
    res.json({
      message: err.message || err,
      error: true,
      success: false,
    });
  }
};

const deleteBook = async (req, res) => {
  try {
    await bookModel.findByIdAndDelete(req.params.id);
    res.status(201).json({
      success: true,
      message: "Book deleted successfully",
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error,
    });
  }
};

module.exports = {
  createBook,
  getAllBooks,
  getSingleBook,
  getCategoryWiseBook,
  getCategoryBook,
  getBookDetails,
  filterBookController,
  updateBook,
  searchBook,
  deleteBook,
};
