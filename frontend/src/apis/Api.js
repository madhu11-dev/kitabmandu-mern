import axios from "axios";

const Api = axios.create({
  baseURL: "http://localhost:5500",
  withCredentials: true,
  headers: {
    "Content-Type": "multipart/form-data",
  },
});

//make a config for token
const config = {
  headers: {
    "Content-Type": "application/json",
    Authorization: `Bearer ${localStorage.getItem("token")}`,
  },
};

// Register API
export const registerUserApi = (data) => Api.post("/api/user/register", data);

//Login API
export const loginUserApi = (data) => Api.post("/api/user/login", data);

export const allUsersApi = () => Api.get("/api/user/all-users", config);

export const createBookApi = (data) => Api.post("/api/book/create", data);

export const getAllBooksApi = () => Api.get("/api/book/get_all_books", config);

export const getSingleBookApi = (id) =>
  Api.get(`/api/book/get_single_book/${id}`, config);

export const deleteBookApi = (id) =>
  Api.delete(`/api/book/delete_book/${id}`, config);

export const updateBookApi = (id, data) =>
  Api.put(`/api/book/update_book/${id}`, data, config);

export const getCategoryBookApi = () =>
  Api.get("/api/book/get-categoryBook", config);

export const categoryWiseBookApi = (data) =>
  Api.post("/api/book/category-book", data, config);

export const bookDetailsApi = (data) =>
  Api.post("/api/book/book-details", data, config);

export const addToCartBookApi = (data) =>
  Api.post("/api/cart/addtocart", data, config);

export const addToCartBookCountApi = () =>
  Api.get("/api/cart/countAddToCartBook", config);

export const addToCartBookViewApi = () =>
  Api.get("/api/cart/view-cart-book", config);

export const updateCartBookApi = (data) =>
  Api.post("/api/cart/update-cart-book", data, config);

export const deleteCartBookApi = (data) =>
  Api.post("/api/cart/delete-cart-book", data, config);

export const searchBookApi = (searchTerm) => {
  return Api.get(
    `/api/book/search?q=${encodeURIComponent(searchTerm)}`,
    config
  );
};
export const filterBookApi = (data) =>
  Api.post("/api/book/filter-book", data, config);
// forgot password
export const forgotPasswordApi = (data) =>
  Api.post("api/user/forgot_password", data);

export const verifyOtpApi = (data) => Api.post("api/user/verify_otp", data);

export const addToWishlist = (bookId) =>
  Api.post("api/wishlist/add", { bookId }, config);

export const getWishlist = () => Api.get("api/wishlist/view", config);

export const removeFromWishlist = (bookId) =>
  Api.post("api/wishlist/remove", { bookId }, config);

export const getWishlistCount = () => Api.get("api/wishlist/count", config);
