import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const Header = () => {
    const navigate = useNavigate();
    const [adminName, setAdminName] = useState(
        sessionStorage.getItem("userName") || "Admin User"
    );
    const [searchQuery, setSearchQuery] = useState("");
    const [showSuggestions, setShowSuggestions] = useState(false);

    // Pages for search
    const pages = [
        { name: "Dashboard", path: "/dashboard" },
        { name: "Booking", path: "/AdminBookings" },
        { name: "Room List", path: "/admin/rooms" },
        { name: "Add New Room", path: "/admin/room/add" },
        { name: "Messages", path: "/AdminContacts" }
    ];

    // Logout handler
    const handleLogout = () => {
        sessionStorage.removeItem("token");
        sessionStorage.removeItem("role");
        sessionStorage.removeItem("userName");
        navigate("/login");
    };

    // Search handler on enter
    const handleSearch = (e) => {
        e.preventDefault();
        const result = pages.find(page =>
            page.name.toLowerCase() === searchQuery.toLowerCase()
        );
        if (result) {
            navigate(result.path);
        } else {
            alert("No page found for this search!");
        }
        setSearchQuery("");
        setShowSuggestions(false);
    };

    // Suggestions filter
    const filteredSuggestions = pages.filter(page =>
        page.name.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <>
            {/* Navbar Start */}
            <nav className="navbar navbar-expand bg-light navbar-light sticky-top px-4 py-0">
                <a href="index.html" className="navbar-brand d-flex d-lg-none me-4">
                    <h2 className="text-primary mb-0">
                        <i className="fa fa-hashtag"></i>
                    </h2>
                </a>
                <a href="#" className="sidebar-toggler flex-shrink-0">
                    <i className="fa fa-bars"></i>
                </a>

                {/* Search Form */}
                <form
                    className="d-none d-md-flex ms-4 position-relative"
                    onSubmit={handleSearch}
                    onFocus={() => setShowSuggestions(true)}
                    onBlur={() => setTimeout(() => setShowSuggestions(false), 150)} // small delay to allow click
                >
                    <input
                        className="form-control border-0"
                        type="search"
                        placeholder="Search pages..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />

                    {/* Suggestions Dropdown */}
                    {showSuggestions && searchQuery && (
                        <ul className="list-group position-absolute mt-1" style={{ zIndex: 1000 }}>
                            {filteredSuggestions.length > 0 ? (
                                filteredSuggestions.map((page, index) => (
                                    <li
                                        key={index}
                                        className="list-group-item list-group-item-action"
                                        style={{ cursor: "pointer" }}
                                        onMouseDown={() => { navigate(page.path); setSearchQuery(""); }}
                                    >
                                        {page.name}
                                    </li>
                                ))
                            ) : (
                                <li className="list-group-item text-muted">No matches</li>
                            )}
                        </ul>
                    )}
                </form>

                <div className="navbar-nav align-items-center ms-auto">
                    {/* User Dropdown */}
                    <div className="nav-item dropdown">
                        <a
                            href="#"
                            className="nav-link dropdown-toggle"
                            data-bs-toggle="dropdown"
                        >
                            <img
                                className="rounded-circle me-lg-2"
                                src="/src/assets/img/user.jpg"
                                alt=""
                                style={{ width: "40px", height: "40px" }}
                            />
                            <span className="d-none d-lg-inline-flex">{adminName}</span>
                        </a>
                        <div className="dropdown-menu dropdown-menu-end bg-light border-0 rounded-0 rounded-bottom m-0">
                            <a href="#" className="dropdown-item">My Profile</a>
                            <a href="#" className="dropdown-item">Settings</a>
                            <a href="#" className="dropdown-item" onClick={handleLogout}>
                                Log Out
                            </a>
                        </div>
                    </div>
                </div>
            </nav>
            {/* Navbar End */}

            {/* Sidebar Start */}
            <div className="sidebar pe-4 pb-3">
                <nav className="navbar bg-light navbar-light">
                    <Link to="/dashboard" className="navbar-brand mx-4 mb-3">
                        <h3 className="text-primary">
                            <i className="fa fa-hashtag me-2"></i>Hotel
                        </h3>
                    </Link>
                    <div className="d-flex align-items-center ms-4 mb-4">
                        <div className="position-relative">
                            <img
                                className="rounded-circle"
                                src="/src/assets/img/user.jpg"
                                alt="Admin"
                                style={{ width: "40px", height: "40px" }}
                            />
                            <div className="bg-success rounded-circle border border-2 border-white position-absolute end-0 bottom-0 p-1"></div>
                        </div>
                        <div className="ms-3">
                            <h6 className="mb-0">{adminName}</h6>
                            <span>Admin</span>
                        </div>
                    </div>

                    <div className="navbar-nav w-100">
                        <Link to="/dashboard" className="nav-item nav-link active">
                            <i className="fa fa-tachometer-alt me-2"></i>Dashboard
                        </Link>
                        <Link to="/AdminBookings" className="nav-item nav-link">
                            <i className="fa fa-tachometer-alt me-2"></i>Booking
                        </Link>

                        {/* Rooms Dropdown */}
                        <div className="nav-item dropdown">
                            <a href="#" className="nav-link dropdown-toggle" data-bs-toggle="dropdown">
                                <i className="fa fa-bed me-2"></i>Rooms
                            </a>
                            <div className="dropdown-menu bg-transparent border-0">
                                <Link to="/admin/room/add" className="dropdown-item">Add New Room</Link>
                                <Link to="/admin/rooms" className="dropdown-item">Room List</Link>
                            </div>
                        </div>

                        <Link to="/AdminContacts" className="nav-item nav-link">
                            <i className="fa fa-tachometer-alt me-2"></i>Messages
                        </Link>

                        <button
                            className="nav-item nav-link btn btn-link text-start"
                            onClick={handleLogout}
                        >
                            <i className="fa fa-sign-out-alt me-2"></i>Logout
                        </button>
                    </div>
                </nav>
            </div>
            {/* Sidebar End */}
        </>
    );
};

export default Header;
