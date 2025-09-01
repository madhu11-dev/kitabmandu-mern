import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { searchBookApi } from "../apis/Api";

const SearchBookPage = () => {
  const location = useLocation();
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const params = new URLSearchParams(location.search);
  const searchTerm = params.get("q") || "";

  useEffect(() => {
    const fetchBook = async () => {
      if (!searchTerm) {
        setData([]);
        return;
      }

      setLoading(true);
      setError(null);

      try {
        const response = await searchBookApi(searchTerm);
        setData(response.data.data || []);
      } catch (err) {
        console.error(err);
        setError("Failed to load search results.");
      }

      setLoading(false);
    };

    fetchBook();
  }, [searchTerm]);

  return (
    <div className="container mx-auto p-4">
      {loading && (
        <p className="text-lg text-center text-gray-500">Loading...</p>
      )}

      {error && <p className="text-lg text-center text-red-500">{error}</p>}

      {!loading && !error && (
        <>
          <p className="text-lg font-semibold my-3">
            Search Results: {data.length}
          </p>

          {data.length === 0 ? (
            <p className="text-lg text-center text-gray-500">
              No results found for "{searchTerm}"
            </p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {data.map((book) => (
                <div key={book._id} className="border p-4 rounded-lg">
                  <Link to={`/books`}>
                    <img
                      src={`http://localhost:5500/books/${book.bookImage}`}
                      alt={book.bookName}
                      className="w-full h-56 object-fill rounded hover:opacity-80 transition duration-200"
                    />
                  </Link>
                  <h2 className="text-xl font-semibold mt-2">
                    {book.bookName}
                  </h2>
                </div>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default SearchBookPage;
