import { Navigate, Outlet } from "react-router-dom";

import { useAuth } from "../context/AuthContext";


function ProtectedRoute() {

  const { isLoggedIn } = useAuth();


  // Agar user login nahi hai

  if (!isLoggedIn) {
    return <Navigate to="/login" replace />;
  }


  // Agar user login hai

  return <Outlet />;
}


export default ProtectedRoute;