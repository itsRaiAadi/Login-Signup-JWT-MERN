import React from "react";
import { Navigate } from "react-router-dom";

const ProtectRouter = ({ children }) => {
  const isLoggedIn = localStorage.getItem("loggedInUser");
  if (!isLoggedIn) {
    return <Navigate to={"/login"} replace />;
  }
  return children;
};

export default ProtectRouter;
