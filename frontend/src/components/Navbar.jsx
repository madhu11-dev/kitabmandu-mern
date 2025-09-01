import { useEffect, useRef, useState } from "react";
import { FaHeart, FaSearch, FaShoppingBag, FaTh, FaUser } from "react-icons/fa";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { addToCartBookCountApi, getWishlistCount } from "../apis/Api";

const Navbar = () => {
  const user = JSON.parse(localStorage.getItem("user"));
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const dropdownRef = useRef(null);
  const [wishlistCount, setWishlistCount] = useState(0);
  const navigate = useNavigate();
  const searchInput = useLocation();
  const URLSearch = new URLSearchParams(searchInput?.search);
  const searchQuery = URLSearch.getAll("q");
  const [search, setSearch] = useState(searchQuery);

  const handleSearch = (e) => {
    const { value } = e.target;
    setSearch(value);
    if (value) {
      navigate(`/search?q=${value}`);
    } else {
      navigate("/search");
    }
  };

  useEffect(() => {
    const fetchWishlistCount = async () => {
      try {
        const res = await getWishlistCount();
        if (res.data.success) {
          setWishlistCount(res.data.data.count);
        }
      } catch (err) {
        console.error("Error loading wishlist count", err);
      }
    };

    fetchWishlistCount();
  }, []);

  const handleLogout = () => {
    localStorage.clear();
    window.location.href = "/login";
  };

  const fetchCartCount = async () => {
    try {
      const res = await addToCartBookCountApi();
      if (res.data.success) {
        setCartCount(res.data.data.count || 0);
      }
    } catch (err) {
      console.error("Error fetching cart count:", err);
      setCartCount(0);
    }
  };

  useEffect(() => {
    fetchCartCount();
  }, []);

  // Close dropdown on outside click
  useEffect(() => {
    function handleClickOutside(e) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <>
      <nav>
        <div className="flex items-center justify-between px-8 py-4 bg-white shadow">
          <Link className="btn" to={"/"}>
            <div className="flex items-center gap-2">
              <img src="/logo1.png" alt="logo" className="w-20 h-20" />
              <h1 className="text-2xl font-bold text-black">Kitabmandu</h1>
            </div>
          </Link>

          <div className="flex-1 mx-8">
            <div className="flex items-center bg-gray-100 border border-gray-300 rounded-full px-4 py-2">
              <input
                type="text"
                placeholder="I am shopping for..."
                className="flex-grow bg-transparent outline-none text-gray-600"
                value={search}
                onChange={handleSearch}
              />
              <FaSearch className="text-gray-500" />
            </div>
          </div>

          <div className="flex items-center gap-6 text-gray-500 relative">
            {user ? (
              <div ref={dropdownRef} className="relative">
                <button
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  className="flex items-center gap-1 text-gray-700 cursor-pointer px-2 py-1 hover:bg-gray-100 rounded"
                >
                  <FaUser />
                  <span className="text-sm">{user.firstName}</span>
                </button>

                {dropdownOpen && (
                  <div className="absolute top-full right-0 mt-2 w-48 bg-white shadow-md border rounded-md z-50">
                    {user.isAdmin && (
                      <>
                        <Link
                          to="/admin/dashboard"
                          className="btn block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                        >
                          Admin Dashboard
                        </Link>
                        <Link
                          to="/admin/all-users"
                          className="btn block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                        >
                          All Users
                        </Link>
                      </>
                    )}
                    <button
                      onClick={handleLogout}
                      className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                    >
                      Logout
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <Link
                to="/login"
                className="btn flex items-center gap-1 hover:text-gray-600 transition"
              >
                <FaUser />
                <span className="text-sm">My Account</span>
              </Link>
            )}

            <Link
              to="/wishlist"
              className="btn flex items-center gap-1 hover:text-gray-600 transition"
            >
              <FaHeart />
              <span className="text-sm"> {wishlistCount} </span>
            </Link>
          </div>
        </div>

        <div className="bg-purple-900 text-white px-8 py-3 flex items-center justify-between text-sm font-medium">
          <div className="flex items-center gap-8">
            <Link className="btn" to={"/category"}>
              <div className="flex items-center gap-2 text-white bg-purple-800 px-4 py-2 rounded">
                <FaTh className="text-lg" />
                <span>Categories</span>
              </div>
            </Link>

            <div className="flex gap-6">
              <Link to="/" className="btn text-white hover:text-gray-300">
                Home
              </Link>
              <Link to="/books" className="btn text-white hover:text-gray-300">
                Books
              </Link>
              <Link
                to="/category"
                className="btn text-white hover:text-gray-300"
              >
                All Categories
              </Link>
              <Link
                to="/contact"
                className="btn text-white hover:text-gray-300"
              >
                Contact
              </Link>
            </div>
          </div>

          <Link to="/addtocart" className="btn">
            <div className="flex items-center gap-1 text-white bg-purple-800 px-3 py-1 rounded">
              <FaShoppingBag />
              <div className="text-sm leading-4">
                <div>Cart</div>
                <div className="text-xs">({cartCount} items)</div>
              </div>
            </div>
          </Link>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
