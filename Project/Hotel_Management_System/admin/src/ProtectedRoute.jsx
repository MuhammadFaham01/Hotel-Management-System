import React from "react";
import { Navigate, useLocation } from "react-router-dom";

export default function ProtectedRoute({ children, requiredRole }) {
  // Session Storage se token aur role nikaal rahe hain
  const token = sessionStorage.getItem("token");
  const role = sessionStorage.getItem("role");

  const location = useLocation(); 

  // 1️⃣ Authentication Check (Token is required)
  if (!token) {
    // Agar token nahi hai, toh login page par bhej do
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  // 2️⃣ Authorization Check (Role is required)
  // Agar role number (1) session mein store role string ("1") se match nahi karta
  if (requiredRole && Number(role) !== requiredRole) {
    // Agar role match nahi kiya, toh unauthorized page par bhej do
    return <Navigate to="/unauthorized" replace />;
  }

  // 3️⃣ Agar sab theek hai to child component (Dashboard) render karo
  return <>{children}</>;
}   