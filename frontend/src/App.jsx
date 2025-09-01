import { Route, Routes } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "./App.css";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import AddToCartPage from "./pages/AddToCartPage";
import AdminDashboard from "./pages/admin/AdminDashboard";
import AllUsers from "./pages/admin/AllUsers";
import UpdateBook from "./pages/admin/UpdateBook";
import BookDetails from "./pages/BookDetails";
import BookListPage from "./pages/BookListPage";
import Categories from "./pages/Categories";
import HomePage from "./pages/Homepage";
import Login from "./pages/Login";
import SearchBookPage from "./pages/SearchBookPage";
import Signup from "./pages/Signup";
import WishlistPage from "./pages/WishlistPage";
import AdminRoutes from "./protected_routes/AdminRoutes";
import UserRoutes from "./protected_routes/UserRoutes";

function App() {
  return (
    <>
      <Navbar />
      <ToastContainer />

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Signup />} />
        <Route path="/search" element={<SearchBookPage />} />

        <Route element={<AdminRoutes />}>
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
          <Route path="/admin/update/:id" element={<UpdateBook />} />
          <Route path="/admin/all-users" element={<AllUsers />} />
        </Route>

        <Route element={<UserRoutes />}>
          <Route path="/addtocart" element={<AddToCartPage />} />
          <Route path="/wishlist" element={<WishlistPage />} />
          <Route path="/books" element={<BookListPage />} />
          <Route path="/category" element={<Categories />} />
          <Route path="/book-details/:id" element={<BookDetails />} />
        </Route>
      </Routes>

      <Footer />
    </>
  );
}

export default App;
