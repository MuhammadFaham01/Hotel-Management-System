// Corrected App.jsx

import React from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";

// Components
import Header from "./components/header.jsx";
import Footer from "./components/footer.jsx";
import Dashboard from "./components/dashboard.jsx"; 
import Login from "./components/adminlogin.jsx";
import ProtectedRoute from "./ProtectedRoute.jsx";

// ROOM MANAGEMENT COMPONENTS
import AdminRoomsList from "./components/AdminRoomsList.jsx";
import AddRoom from "./components/AddRoom.jsx";
import UpdateRoom from "./components/UpdateRoom.jsx";
import Booking from "./components/Booking.jsx";
import AdminContacts from "./components/Messages.jsx";
function App() {
  const location = useLocation();

  // Agar current page "/login" hai → Header & Footer hide
  const hideLayout = location.pathname === "/login";

  return (
    <>
      <div className="content">

        {/* Header hide on login page */}
        {!hideLayout && <Header />}

        <Routes>
          {/* PUBLIC ROUTE */}
          <Route path="/login" element={<Login />} />
          <Route path="/AdminContacts" element={<AdminContacts />} />

          <Route path="/unauthorized" element={<h1>403 - Unauthorized Access</h1>} />

          {/* PROTECTED ROUTES */}
          <Route
            path="/"
            element={
              <ProtectedRoute requiredRole={1}>
                <Dashboard />
              </ProtectedRoute>
            }
          />

          <Route
            path="/dashboard"
            element={
              <ProtectedRoute requiredRole={1}>
                <Dashboard />
              </ProtectedRoute>
            }
          />

          
   <Route
            path="/AdminBookings"
            element={
              <ProtectedRoute requiredRole={1}>
                <Booking />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/rooms"
            element={
              <ProtectedRoute requiredRole={1}>
                <AdminRoomsList />
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/room/add"
            element={
              <ProtectedRoute requiredRole={1}>
                <AddRoom />
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/room/update/:id"
            element={
              <ProtectedRoute requiredRole={1}>
                <UpdateRoom />
              </ProtectedRoute>
            }
          />

          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>

        {/* Footer hide on login page */}
        {!hideLayout && <Footer />}

      </div>
    </>
  );
}

export default App;
