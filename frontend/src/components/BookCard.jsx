import { useState } from "react";
import { FaHeart, FaRegHeart } from "react-icons/fa";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import { addToCartBookApi, addToWishlist } from "../apis/Api";

const BookCard = ({ book, view = "grid" }) => {
  const [wishlist, setWishlist] = useState([]);
  const isWishlisted = wishlist.some((item) => item._id === book._id);

  if (!book) return null;

  const handleAddToCart = () => {
    addToCartBookApi({ bookId: book._id, quantity: 1 })
      .then((res) => {
        if (res.data.success) toast.success("Book added to cart!");
        else toast.error(res.data.message || "Failed to add to cart");
      })
      .catch(() => toast.error("Something went wrong!"));
  };

  const handleAddToWishlist = () => {
    if (isWishlisted) {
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
    <div
      className={`bg-white rounded-lg shadow-md transition duration-200 overflow-hidden relative ${
        view === "list" ? "flex gap-4 items-start p-3" : "p-2 w-full"
      }`}
    >
      <button
        className={`absolute top-2 right-2 ${
          isWishlisted ? "text-red-500" : "text-gray-400 hover:text-red-500"
        }`}
        title={isWishlisted ? "Remove from Wishlist" : "Add to Wishlist"}
        onClick={handleAddToWishlist}
      >
        {isWishlisted ? <FaHeart size={18} /> : <FaRegHeart size={18} />}
      </button>

      {/* Book Image */}
      <Link to={`/books/${book._id}`}>
        <img
          src={`http://localhost:5500/books/${book.bookImage}`}
          alt={book.bookName}
          className={`${
            view === "list"
              ? "w-28 h-40 object-cover rounded"
              : "w-full h-56 object-fill"
          }`}
        />
      </Link>

      {/* Book Details */}
      <div className={`${view === "list" ? "flex-1" : "text-center"} p-2`}>
        <p className="text-base font-semibold text-gray-700 mb-1">
          {book.bookName}
        </p>
        <p className="text-sm text-gray-500 mb-1">{book.category}</p>
        <p className="text-sm font-bold text-purple-800 mt-1 mb-2">
          Rs. {book.sellingPrice}
        </p>
        <p className="text-sm font-bold text-slate-400 line-through mt-1 mb-2">
          Rs. {book.bookPrice}
        </p>
        <button
          onClick={handleAddToCart}
          className={`${
            view === "list" ? "text-sm px-2 py-1 w-fit" : "w-full px-4 py-2"
          } mt-2 bg-purple-600 text-white rounded hover:bg-purple-900 transition`}
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default BookCard;
