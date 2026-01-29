// Header.jsx (Modified Code)

import React from "react";
import { NavLink } from "react-router-dom";

const Header = () => {
    // 💡 Function to check login status
    const isAuthenticated = () => {
        // Hum check kar rahe hain ki session storage mein 'token' hai ya nahi
        // Agar token hai, toh user logged in hai (return true)
        return !!sessionStorage.getItem("token");
    };

    const isLoggedIn = isAuthenticated(); // Status check kar liya

    return (
        <header>  
            <div className="header">
                <div className="container">
                    <div className="row">
                        <div className="col-xl-3 col-lg-3 col-md-3 col-sm-3 col logo_section">
                            <div className="full">
                                <div className="center-desk">
                                    <div className="logo">
                                        <NavLink to="/">
                                            <img src="src/assets/images/logo.png" alt="logo" />
                                        </NavLink>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-xl-9 col-lg-9 col-md-9 col-sm-9">
                            <nav className="navigation navbar navbar-expand-md navbar-dark">
                                {/* ... Toggler Button (Same as before) ... */}
                                <button
                                    className="navbar-toggler"
                                    type="button"
                                    data-toggle="collapse"
                                    data-target="#navbarsExample04"
                                    aria-controls="navbarsExample04"
                                    aria-expanded="false"
                                    aria-label="Toggle navigation"
                                >
                                    <span className="navbar-toggler-icon"></span>
                                </button>
                                
                                <div className="collapse navbar-collapse" id="navbarsExample04">
                                    <ul className="navbar-nav mr-auto">
                                        {/* Static Nav Links (Home, About, Room, Gallery, Blog, Contact) */}
                                        <li className="nav-item">
                                            <NavLink className="nav-link" to="/" end>Home</NavLink>
                                        </li>
                                        <li className="nav-item">
                                            <NavLink className="nav-link" to="/About">About</NavLink>
                                        </li>
                                        <li className="nav-item">
                                            <NavLink className="nav-link" to="/Room">Room</NavLink>
                                        </li>
                                        <li className="nav-item">
                                            <NavLink className="nav-link" to="/Gallery">Gallery</NavLink>
                                        </li>
                                        <li className="nav-item">
                                            <NavLink className="nav-link" to="/Blog">Blog</NavLink>
                                        </li>
                                        <li className="nav-item">
                                            <NavLink className="nav-link" to="/Contact">Contact</NavLink>
                                        </li>
                                        
                                        {/* 🎯 CONDITIONAL LINKS (Login/Register ya Logout) */}
                                        
                                        {/* 🟢 Agar user LOGGED OUT hai (!isLoggedIn) toh Login aur Register dikhao */}
                                        {!isLoggedIn && (
                                            <>
                                                <li className="nav-item">
                                                    <NavLink className="nav-link" to="/login">
                                                        Login
                                                    </NavLink>
                                                </li>
                                                <li className="nav-item">
                                                    <NavLink className="nav-link" to="/register">
                                                        Register
                                                    </NavLink>
                                                </li>
                                            </>
                                        )}

                                        {/* 🔴 Agar user LOGGED IN hai (isLoggedIn) toh Logout button dikhao (Optional) */}
                                        {isLoggedIn && (
                                            <li className="nav-item">
                                                {/* Yahan aap ek Logout function call kar sakte hain */}
                                                <button 
                                                    className="nav-link btn btn-link" 
                                                    onClick={() => {
                                                        sessionStorage.removeItem("token");
                                                        sessionStorage.removeItem("role");
                                                        // Page reload ya home page par redirect karein
                                                        window.location.href = "/";
                                                    }}
                                                    style={{ color: 'white', textDecoration: 'none' }} 
                                                >
                                                    Logout
                                                </button>
                                            </li>
                                        )}
                                        
                                    </ul>
                                </div>
                            </nav>
                        </div>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;