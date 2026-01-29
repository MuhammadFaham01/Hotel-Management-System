// Modified App.jsx (Frontend)

import { Routes, Route } from "react-router-dom";
import Layout from "./components/FrontendLayout.jsx"; // Frontend Layout
import Home from "./components/Home.jsx";
import About from './components/about.jsx';
import Blog from './components/blog.jsx';
import Gallery from './components/gallery.jsx';
import Contact from './components/contact.jsx';
import Room from './components/room.jsx';
import Login from "./components/Login.jsx";
import Register from "./components/Register.jsx";

// ADMIN COMPONENTS 
import Dashboard from "../../admin/src/components/dashboard.jsx";
import AdminLayout from "../../admin/src/components/AdminLayout.jsx"; 
import ProtectedRoute from "../../admin/src/ProtectedRoute.jsx"; // Security component

function App() {

  return (
    <Routes>
       
        {/* ========================================= */}
        {/* AUTH/STANDALONE ROUTES (NO Header/Footer) */}
        {/* ========================================= */}
        
        {/* 🟢 LOGIN PAGE: Layout se bahar */}
        <Route path="/login" element={<Login />} />
        
        {/* 🟢 REGISTER PAGE: Layout se bahar */}
        <Route path="/register" element={<Register />} />
        
        {/* ========================================= */}
        {/* ADMIN/PROTECTED ROUTE */}
        {/* ========================================= */}
       <Route 
            path="dashboard" 
            element={
                <ProtectedRoute requiredRole={1}>
                    <AdminLayout>
                        <Dashboard />
                    </AdminLayout>
                </ProtectedRoute>
            } 
        />
       
        {/* ========================================= */}
        {/* PUBLIC/FRONTEND ROUTES (WITH Header/Footer) */}
        {/* ========================================= */}
      <Route path="/" element={<Layout />}>
        {/* Layout ke andar ye child routes render honge */}
        <Route index element={<Home />} /> {/* "/" ka default route */}
        <Route path="home" element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="blog" element={<Blog />} />
        <Route path="gallery" element={<Gallery />} />
        <Route path="contact" element={<Contact />} />
        <Route path="room" element={<Room />} />
        {/* Login aur Register ko yahan se HATA diya gaya hai */}
      </Route>
    </Routes>
  );
}

export default App;