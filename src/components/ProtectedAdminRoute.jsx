import React from "react";
import { Navigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";

const ProtectedAdminRoute = ({ children }) => {
  const token = localStorage.getItem("token");

  if (!token) {
    return <Navigate to="/admin/login" replace />;
  }

  try {
    const decoded = jwtDecode(token);

    // Only admins are allowed
    if (decoded.role !== "admin") {
      localStorage.clear();
      return <Navigate to="/admin/login" replace />;
    }

    // Check if the token has expired
    const currentTime = Date.now() / 1000;

    if (decoded.exp < currentTime) {
      localStorage.clear();
      return <Navigate to="/admin/login" replace />;
    }

    return children;
  } catch (error) {
    localStorage.clear();
    return <Navigate to="/admin/login" replace />;
  }
};

export default ProtectedAdminRoute;
