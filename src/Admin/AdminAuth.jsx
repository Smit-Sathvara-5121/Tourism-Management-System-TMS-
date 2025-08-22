import { Navigate, Outlet } from "react-router-dom";

const RequireAdminAuth = () => {
  const isAdminLoggedIn = localStorage.getItem("adminLoggedIn");

  return isAdminLoggedIn ? <Outlet /> : <Navigate to="/AdminLogin" replace />;
};

export default RequireAdminAuth;
