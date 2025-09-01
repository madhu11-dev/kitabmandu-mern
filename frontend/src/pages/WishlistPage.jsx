// src/pages/WishlistPage.jsx

import { useEffect, useState } from "react";
import { FaTrash } from "react-icons/fa";
import { getWishlist, removeFromWishlist } from "../apis/Api";

const WishlistPage = () => {
  const [wishlistBooks, setWishlistBooks] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchWishlistBooks = async () => {
    try {
      const res = await getWishlist();
      if (res.data.success) {
        setWishlistBooks(res.data.data);
      }
    } catch (err) {
      console.error("Error fetching wishlist:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleRemove = async (bookId) => {
    try {
      await removeFromWishlist(bookId);
      fetchWishlistBooks();
    } catch (err) {
      console.error("Error removing from wishlist:", err);
    }
  };

  useEffect(() => {
    fetchWishlistBooks();
  }, []);

  if (loading) return <p className="text-center mt-8">Loading...</p>;

  if (wishlistBooks.length === 0)
    return <p className="text-center mt-8">Your wishlist is empty.</p>;

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <h2 className="text-2xl font-bold mb-4">Your Wishlist</h2>
      <div className="grid md:grid-cols-3 gap-6">
        {wishlistBooks.map((book) => (
          <div
            key={book._id}
            className="border p-4 rounded shadow-md flex flex-col justify-between"
          >
            <img
              src={`http://localhost:5500/books/${book.bookId?.bookImage}`}
              alt={book.bookId?.bookName}
              className="w-full h-48 object-cover mb-4"
            />
            <div>
              <h3 className="text-lg font-semibold">{book.bookId?.bookName}</h3>

              <p className="text-md text-purple-800 font-bold">
                Rs. {book.bookId?.bookPrice}
              </p>
            </div>
            <div className="mt-4 flex justify-end">
              <button
                onClick={() => handleRemove(book.bookId?._id)}
                className="text-red-500 hover:text-red-700"
              >
                <FaTrash />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WishlistPage;
