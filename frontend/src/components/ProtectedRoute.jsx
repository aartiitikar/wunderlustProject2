import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { useFlash } from "../context/FlashContext";

function ProtectedRoute({ children }) {
  const currUser = JSON.parse(localStorage.getItem("user") || "null");
  const { addFlash } = useFlash();
  const [flashed, setFlashed] = useState(false);

  useEffect(() => {
    if (!currUser && !flashed) {
      addFlash("error", "you must be logged in to create listing!");
      setFlashed(true);
    }
  }, [currUser, flashed, addFlash]);

  if (!currUser) {
    return <Navigate to="/login" />;
  }

  return children;
}

export default ProtectedRoute;
