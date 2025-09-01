import { Navigate, Outlet } from "react-router-dom";

const AdminRoutes = () => {
  //get User information
  const user = JSON.parse(localStorage.getItem("user"));

  return user != null && user.isAdmin ? <Outlet /> : <Navigate to={"/login"} />;
};

export default AdminRoutes;
