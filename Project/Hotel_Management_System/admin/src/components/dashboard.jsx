import React, { useState } from "react"; // useState hook import kiya
import { Link, useNavigate } from "react-router-dom"; // useNavigate hook import kiya

// Helper function to safely get the username from sessionStorage
const getAdminName = () => {
    // Session Storage se stored naam nikalta hai, agar nahi mila toh "Admin User" default rakho
    return sessionStorage.getItem("userName") || "Admin User"; 
};

const Dashboard = () => {
    const navigate = useNavigate(); // Navigation ke liye hook
    // State ko seedhe sessionStorage se load karo.
    const [adminName, setAdminName] = useState(getAdminName());
    
    // ⭐ LOGOUT FUNCTION
    const handleLogout = (e) => {
        e.preventDefault(); 
        sessionStorage.clear(); // Session Storage clear karo (token, role, name)
        navigate('/'); // User ko login page par redirect karo
    };

    return (
        <>
          

            {/* Sale & Revenue Start (No changes needed) */}
            <div className="container-fluid pt-4 px-4">
                <div className="row g-4">
                    {[
                        { icon: "fa-chart-line", title: "Today Sale", value: "$1234" },
                        { icon: "fa-chart-bar", title: "Total Sale", value: "$1234" },
                        { icon: "fa-chart-area", title: "Today Revenue", value: "$1234" },
                        { icon: "fa-chart-pie", title: "Total Revenue", value: "$1234" },
                    ].map((item, index) => (
                        <div className="col-sm-6 col-xl-3" key={index}>
                            <div className="bg-light rounded d-flex align-items-center justify-content-between p-4">
                                <i className={`fa ${item.icon} fa-3x text-primary`}></i>
                                <div className="ms-3">
                                    <p className="mb-2">{item.title}</p>
                                    <h6 className="mb-0">{item.value}</h6>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            {/* Sale & Revenue End */}

            {/* Sales Charts Start (No changes needed) */}
            <div className="container-fluid pt-4 px-4">
                <div className="row g-4">
                    <div className="col-sm-12 col-xl-6">
                        <div className="bg-light text-center rounded p-4">
                            <div className="d-flex align-items-center justify-content-between mb-4">
                                <h6 className="mb-0">Worldwide Sales</h6>
                                <a href="#">Show All</a>
                            </div>
                            <canvas id="worldwide-sales"></canvas>
                        </div>
                    </div>
                    <div className="col-sm-12 col-xl-6">
                        <div className="bg-light text-center rounded p-4">
                            <div className="d-flex align-items-center justify-content-between mb-4">
                                <h6 className="mb-0">Sales & Revenue</h6>
                                <a href="#">Show All</a>
                            </div>
                            <canvas id="salse-revenue"></canvas>
                        </div>
                    </div>
                </div>
            </div>
            {/* Sales Charts End */}

            {/* Recent Sales Start */}
            <div className="container-fluid pt-4 px-4">
                <div className="bg-light text-center rounded p-4">
                    <div className="d-flex align-items-center justify-content-between mb-4">
                        <h6 className="mb-0">Recent Sales</h6>
                        <a href="#">Show All</a>
                    </div>
                    <div className="table-responsive">
                        <table className="table text-start align-middle table-bordered table-hover mb-0">
                            <thead>
                                <tr className="text-dark">
                                    <th scope="col"><input className="form-check-input" type="checkbox" /></th>
                                    <th scope="col">Date</th>
                                    <th scope="col">Invoice</th>
                                    <th scope="col">Customer</th>
                                    <th scope="col">Amount</th>
                                    <th scope="col">Status</th>
                                    <th scope="col">Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {[1, 2, 3, 4, 5].map((item) => (
                                    <tr key={item}>
                                        <td><input className="form-check-input" type="checkbox" /></td>
                                        <td>01 Jan 2045</td>
                                        <td>INV-0123</td>
                                        {/* ⭐ CHANGE 3: Table mein Customer ka naam dynamic kiya */}
                                        <td>{adminName}</td> 
                                        <td>$123</td>
                                        <td>Paid</td>
                                        <td><a className="btn btn-sm btn-primary" href="#">Detail</a></td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
            {/* Recent Sales End */}

            {/* Widgets Start */}
            <div className="container-fluid pt-4 px-4">
                <div className="row g-4">
                    {/* Messages Widget */}
                    <div className="col-sm-12 col-md-6 col-xl-4">
                        <div className="h-100 bg-light rounded p-4">
                            <div className="d-flex align-items-center justify-content-between mb-2">
                                <h6 className="mb-0">Messages</h6>
                                <a href="#">Show All</a>
                            </div>
                            {[1, 2, 3, 4].map((msg) => (
                                <div
                                    className="d-flex align-items-center border-bottom py-3"
                                    key={msg}
                                >
                                    <img
                                        className="rounded-circle flex-shrink-0"
                                        src="./src/assets/img/user.jpg"
                                        alt=""
                                        style={{ width: "40px", height: "40px" }}
                                    />
                                    <div className="w-100 ms-3">
                                        <div className="d-flex w-100 justify-content-between">
                                            {/* ⭐ CHANGE 4: Messages Widget mein naam dynamic kiya */}
                                            <h6 className="mb-0">{adminName}</h6>
                                            <small>15 minutes ago</small>
                                        </div>
                                        <span>Short message goes here...</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Calendar Widget and To Do List Widget (No changes needed) */}
                    <div className="col-sm-12 col-md-6 col-xl-4">
                        <div className="h-100 bg-light rounded p-4">
                            <div className="d-flex align-items-center justify-content-between mb-4">
                                <h6 className="mb-0">Calendar</h6>
                                <a href="#">Show All</a>
                            </div>
                            <div id="calendar"></div>
                        </div>
                    </div>

                    <div className="col-sm-12 col-md-6 col-xl-4">
                        <div className="h-100 bg-light rounded p-4">
                            <div className="d-flex align-items-center justify-content-between mb-4">
                                <h6 className="mb-0">To Do List</h6>
                                <a href="#">Show All</a>
                            </div>
                            <div className="d-flex mb-2">
                                <input
                                    className="form-control bg-transparent"
                                    type="text"
                                    placeholder="Enter task"
                                />
                                <button type="button" className="btn btn-primary ms-2">
                                    Add
                                </button>
                            </div>
                            {[1, 2, 3, 4, 5].map((task) => (
                                <div
                                    className="d-flex align-items-center border-bottom py-2"
                                    key={task}
                                >
                                    <input className="form-check-input m-0" type="checkbox" />
                                    <div className="w-100 ms-3">
                                        <div className="d-flex w-100 align-items-center justify-content-between">
                                            <span>
                                                {task === 3 ? (
                                                    <del>Short task goes here...</del>
                                                ) : (
                                                    "Short task goes here..."
                                                )}
                                            </span>
                                            <button className="btn btn-sm text-primary">
                                                <i className="fa fa-times"></i>
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
            {/* Widgets End */}
        </>
    );
};  

export default Dashboard;