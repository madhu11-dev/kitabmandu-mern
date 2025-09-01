import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import {
  addToCartBookApi,
  addToWishlist,
  getAllBooksApi,
  getCategoryBookApi,
} from "../apis/Api";
import BannerImage from "../assets/banner.jpeg";
import BookCard from "../components/BookCard";

const HomePage = () => {
  const [books, setBooks] = useState([]);
  const [categories, setCategories] = useState([]);
  const [wishlist, setWishlist] = useState([]);

  useEffect(() => {
    getAllBooksApi()
      .then((res) => setBooks(res.data.books || []))
      .catch((err) => {
        console.error("Failed to fetch books:", err);
        setBooks([]);
      });
  }, []);

  useEffect(() => {
    getCategoryBookApi()
      .then((res) => setCategories(res.data.data || []))
      .catch((err) => {
        console.error("Failed to fetch categories:", err);
        setCategories([]);
      });
  }, []);

  const handleAddToCart = (book) => {
    addToCartBookApi({ bookId: book._id, quantity: 1 })
      .then((res) => {
        if (res.data.success) toast.success("Book added to cart!");
        else toast.error(res.data.message || "Failed to add to cart");
      })
      .catch(() => toast.error("Something went wrong!"));
  };

  const handleAddToWishlist = (book) => {
    if (wishlist.some((item) => item._id === book._id)) {
      toast.warning("Book already in wishlist!");
      return;
    }

    addToWishlist({ bookId: book._id })
      .then((res) => {
        if (res.data.success) {
          toast.success("Book added to wishlist!");
          setWishlist((prev) => [...prev, book]);
        } else {
          toast.error(res.data.message);
        }
      })
      .catch(() => toast.error("Something went wrong!"));
  };

  return (
    <div className="p-6 space-y-12 bg-gray-100 min-h-screen">
      {/* Banner and categories */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white p-4 rounded-xl shadow-md flex flex-col items-center justify-center text-center h-120">
          <p className="text-lg font-semibold text-gray-700">
            Welcome to Kitabmandu!
          </p>
          <p className="mt-2 text-sm text-gray-500">
            Find top selling academic & literature books.
          </p>

          {categories.length > 0 ? (
            <div className="mt-4 flex flex-wrap justify-center gap-2">
              {categories.map((cat, idx) => (
                <span
                  key={idx}
                  className="bg-purple-100 text-purple-800 text-sm px-3 py-1 rounded-full shadow-sm"
                >
                  {cat.category.charAt(0).toUpperCase() + cat.category.slice(1)}
                </span>
              ))}
            </div>
          ) : (
            <p className="text-sm text-gray-400 mt-3">No categories found.</p>
          )}
        </div>

        <div className="md:col-span-2">
          <img
            src={BannerImage}
            alt="Bookshelf Banner"
            className="rounded-xl w-full h-120 object-cover"
          />
        </div>
      </div>

      {/* Books Grid */}
      <div className="px-4 md:px-14">
        <h2 className="text-2xl font-bold mb-6 text-gray-800">
          Top Selling Books
        </h2>

        {books.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
            {books.map((book) => (
              <BookCard
                key={book._id}
                book={book}
                wishlist={wishlist}
                onAddToCart={handleAddToCart}
                onAddToWishlist={handleAddToWishlist}
              />
            ))}
          </div>
        ) : (
          <p className="text-gray-600">No books available at the moment.</p>
        )}
      </div>
    </div>
  );
};

export default HomePage;
