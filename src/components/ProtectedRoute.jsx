import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children }) {
  const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));
  if (!loggedInUser) {
    // not logged in, redirect to login
    return <Navigate to="/login" replace />;
  }

  // logged in, render the page
  return children;
}
