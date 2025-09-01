// components/CategoryCard.jsx
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getCategoryBookApi } from "../apis/Api";

const capitalizeWords = (str) => {
  if (!str) return "";
  return str
    .split(" ")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
};

const CategoryCard = () => {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    getCategoryBookApi()
      .then((res) => {
        setCategories(res.data.data || []);
      })
      .catch((err) => {
        console.error("Failed to fetch categories:", err);
        setCategories([]);
      });
  }, []);

  return (
    <>
      <div className="flex flex-wrap gap-4 mt-6">
        {categories.length === 0 ? (
          <p className="text-gray-500">No categories found.</p>
        ) : (
          categories.map((cat) => (
            <Link className="btn" to={"/books"}>
              <div
                key={cat._id}
                className=" border p-10 rounded shadow hover:shadow-lg w-150 cursor-pointer transition  text-center  mt-10 bg-purple-300 hover:bg-purple-400 grid-cols-2"
              >
                <p className="text-gray-700 font-semibold text-sm">
                  {capitalizeWords(cat.category)}
                </p>
              </div>
            </Link>
          ))
        )}
      </div>
    </>
  );
};

export default CategoryCard;
