import { useEffect, useState, type JSX } from "react";
import { Navigate } from "react-router-dom";
import { supabase } from "../lib/supabase";
import Login from "../pages/Message";

export default function ProtectedRoute({
  children,
}: {
  children: JSX.Element;
}) {
  const [loading, setLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const checkSession = async () => {
      const token  = localStorage.getItem("token");
      if (token) {
        setIsAuthenticated(true);  // Set to true if token exists
      } else {
        setIsAuthenticated(false);  // Set to false if no token
      }
      setLoading(false);  // Set loading to false after the check
    };

    checkSession();
  }, []);

useEffect(() => {
    console.log("Loading state:", loading);
    console.log("Authenticated:", isAuthenticated);
  }, [loading, isAuthenticated]); 

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading...
      </div>
    );
  }
  
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return children;
}
