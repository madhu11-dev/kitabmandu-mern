// components/BookDetails.jsx
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { toast } from "react-toastify";
import { addToCartBookApi, bookDetailsApi } from "../apis/Api";

const BookDetails = () => {
  const { bookId } = useParams();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchBookDetails = async () => {
    setLoading(true);
    try {
      const res = await bookDetailsApi({ bookId });
      if (res.data.success) {
        setBook(res.data.data);
      } else {
        setBook(null);
      }
    } catch (err) {
      console.error("Error fetching book details:", err);
    }
    setLoading(false);
  };

  const handleAddToCart = async (e) => {
    e.preventDefault();
    try {
      await addToCartBookApi(e, book._id);
      toast.success("Book added to cart!");
    } catch (err) {
      toast.error("Failed to add book to cart.", err);
    }
  };

  useEffect(() => {
    fetchBookDetails();
  }, [bookId]);

  if (loading) return <p className="p-5">Loading...</p>;

  if (!book) return <p className="p-5 text-red-500">Book not found.</p>;

  return (
    <div className="max-w-4xl mx-auto p-6 flex gap-10 flex-wrap">
      <div className="flex-1">
        <img
          src={`http://localhost:5500/books/${book.bookImage}`}
          alt={book.bookName}
          className="w-full h-80 object-contain border rounded"
        />
      </div>

      <div className="flex-1 space-y-4">
        <h1 className="text-3xl font-bold">{book.bookName}</h1>
        <p className="text-gray-700">{book.bookDescription}</p>
        <p className="text-xl text-purple-800 font-semibold">
          Rs. {book.sellingPrice}{" "}
          <span className="line-through text-gray-500 text-sm ml-2">
            Rs. {book.bookPrice}
          </span>
        </p>
        <p className="text-sm text-gray-500">Category: {book.category}</p>
        <button
          onClick={handleAddToCart}
          className="bg-purple-900 hover:bg-purple-950 text-white px-5 py-2 rounded-full"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default BookDetails;
