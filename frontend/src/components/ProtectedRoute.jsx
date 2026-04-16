import React, { useEffect, useState } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { auth } from "../firebase";
import { onAuthStateChanged } from "firebase/auth";

const ProtectedRoute = ({ children }) => {
  const [user, setUser] = useState(undefined);
  const location = useLocation();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });

    return () => unsubscribe();
  }, []);

  // ⏳ Loading
  if (user === undefined) {
    return (
      <div className="flex justify-center items-center h-[60vh]">
        <p className="text-gray-400 text-lg animate-pulse">
          Loading... ⏳
        </p>
      </div>
    );
  }

  // ❌ Not logged in
  if (!user) {
    return (
      <Navigate 
        to="/" 
        state={{ from: location }} 
        replace 
      />
    );
  }

  // ✅ Logged in
  return children;
};

export default ProtectedRoute;