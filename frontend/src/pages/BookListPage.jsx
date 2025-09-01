import { useEffect, useState } from "react";
import { FaList, FaThLarge } from "react-icons/fa";
import { getAllBooksApi, getCategoryBookApi } from "../apis/Api";
import BookCard from "../components/BookCard";

const BookListPage = () => {
  const [view, setView] = useState("grid");
  const [sort, setSort] = useState("default");
  const [books, setBooks] = useState([]);
  const [categories, setCategories] = useState([]);
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");

  // Fetch all books
  useEffect(() => {
    getAllBooksApi()
      .then((res) => {
        setBooks(res.data.books || []);
      })
      .catch((error) => {
        console.error("Failed to fetch books:", error);
        setBooks([]);
      });
  }, []);

  // Fetch categories
  useEffect(() => {
    getCategoryBookApi()
      .then((res) => {
        setCategories(res.data.data || []);
      })
      .catch((error) => {
        console.error("Failed to fetch categories:", error);
        setCategories([]);
      });
  }, []);

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const res = await getAllBooksApi();
        let fetchedBooks = res.data.books || [];

        if (sort === "lowToHigh") {
          fetchedBooks.sort((a, b) => a.bookPrice - b.bookPrice);
        } else if (sort === "highToLow") {
          fetchedBooks.sort((a, b) => b.bookPrice - a.bookPrice);
        } else if (sort === "newest") {
          fetchedBooks.sort(
            (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
          );
        } else if (sort === "oldest") {
          fetchedBooks.sort(
            (a, b) => new Date(a.createdAt) - new Date(b.createdAt)
          );
        }

        if (minPrice || maxPrice) {
          const min = minPrice ? parseFloat(minPrice) : 0;
          const max = maxPrice ? parseFloat(maxPrice) : Infinity;
          fetchedBooks = fetchedBooks.filter(
            (book) => book.bookPrice >= min && book.bookPrice <= max
          );
        }

        setBooks(fetchedBooks);
      } catch (error) {
        console.error("Failed to fetch books:", error);
        setBooks([]);
      }
    };

    fetchBooks();
  }, [sort, minPrice, maxPrice]);

  return (
    <div className="flex px-4 md:px-8 py-6 gap-6">
      {/* Sidebar */}
      <aside className="w-64 hidden md:block">
        <div className="mb-6 border p-4 rounded">
          <h3 className="text-lg font-semibold mb-2">Categories</h3>
          <ul className="space-y-1">
            {categories.map((cat) => (
              <li
                key={cat._id}
                className="text-1xl text-gray-700  hover:text-fuchsia-900 font-bold cursor-pointer"
              >
                {cat.category.charAt(0).toUpperCase() + cat.category.slice(1)}
              </li>
            ))}
          </ul>
        </div>

        <div className="mb-6 border p-4 rounded">
          <h3 className="text-lg font-semibold mb-2">Filter by Price</h3>
          <div className="flex items-center justify-between text-sm text-gray-600">
            <span>{minPrice || 400}</span>
            <span>{maxPrice || 1500}</span>
          </div>

          <input
            type="range"
            min="400"
            max="1500"
            step="50"
            value={maxPrice || 1500}
            onChange={(e) => setMaxPrice(e.target.value)}
            className="w-full mt-2"
          />
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1">
        {/* Header with sorting and view toggle */}
        <div className="flex justify-between items-center mb-4">
          <p className="text-sm text-gray-600">
            Total {books.length} products found
          </p>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <label htmlFor="sort" className="text-sm">
                Sort By:
              </label>
              <select
                id="sort"
                className="border border-gray-300 rounded px-2 py-1 text-sm"
                value={sort}
                onChange={(e) => setSort(e.target.value)}
              >
                <option value="default">Default</option>
                <option value="lowToHigh">Price: Low to High</option>
                <option value="highToLow">Price: High to Low</option>
                <option value="newest">Newest</option>
                <option value="oldest">Oldest</option>
              </select>
            </div>

            <div className="flex gap-2">
              <button
                className={`p-2 border rounded ${
                  view === "grid" ? "bg-gray-200" : ""
                }`}
                onClick={() => setView("grid")}
              >
                <FaThLarge />
              </button>
              <button
                className={`p-2 border rounded ${
                  view === "list" ? "bg-gray-200 mt-2" : ""
                }`}
                onClick={() => setView("list")}
              >
                <FaList />
              </button>
            </div>
          </div>
        </div>

        {/* Book View */}
        <div
          className={
            view === "grid"
              ? "grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6"
              : "space-y-4"
          }
        >
          {books.map((book) => (
            <BookCard key={book._id} book={book} view={view} />
          ))}
        </div>
      </main>
    </div>
  );
};

export default BookListPage;
