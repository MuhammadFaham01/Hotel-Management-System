import { useState } from "react";
import axios from "axios";
import { Navigate } from "react-router-dom"; 

function Login() {
    // State for form data and redirection
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [redirectTo, setRedirectTo] = useState(null); 
    const [error, setError] = useState(""); // State for displaying error messages

    const loginUser = async (e) => {
        e.preventDefault(); 
        setError(""); // Clear previous errors

        // Basic Validation Check (Although 'required' in JSX handles this too)
        if (!email || !password) {
            setError("Please enter both email and password.");
            return;
        }

        try {
            const response = await axios.post(
                "http://localhost:5000/api/v1/auth/login",
                { email, password }
            );

            // Assuming your response data structure is { token: "...", user: { role: 1, name: "Admin Name" } }

            // Extract data
            const role = Number(response.data.user.role);
            const token = response.data.token;
            // ⭐ NAME STORAGE IMPLEMENTATION
            const userName = response.data.user.name; // <-- Admin ka Naam extract kiya
            
            // Validation check: ensure essential data is present
            if (!token || isNaN(role) || !userName) {
                 throw new Error("Missing essential user data (Token/Role/Name) in server response.");
            }

            // Store token, role, and name in Session Storage
            sessionStorage.setItem("token", token);
            sessionStorage.setItem("role", role); 
            sessionStorage.setItem("userName", userName); // <-- Naam Store kiya

            // Redirect based on successful login
            if (role === 1) { 
                setRedirectTo("/dashboard");
            } else {
                setRedirectTo("/home"); 
            }

        } catch (err) {
            const errorMessage = err.response?.data?.message || err.message || "Network Error";
            setError(`Login Failed: ${errorMessage}. Please check credentials.`);
            console.error("LOGIN FAILED:", err);
            // alert(`Login Failed: ${errorMessage}`); // Alert ki bajaye ab state use karenge
        }
    };

    if (redirectTo) {
        return <Navigate to={redirectTo} />;
    }

    return (
        // FORM DESIGN: Using Bootstrap classes for look and feel (Card, Shadow, Centered)
        <div className="container d-flex justify-content-center align-items-center" style={{ minHeight: '100vh' }}>
            <div className="col-md-5">
                <div className="card shadow-lg p-4">
                    <h1 className="card-title text-center mb-4 text-primary">Admin Login</h1>
                    <form onSubmit={loginUser}>
                        
                        {/* Display Error Message (Bootstrap Alert) */}
                        {error && (
                            <div className="alert alert-danger" role="alert">
                                {error}
                            </div>
                        )}

                        <div className="mb-3">
                            <label htmlFor="emailInput" className="form-label">Email address</label>
                            <input
                                id="emailInput"
                                placeholder="Enter Your Email"
                                type="email"
                                className="form-control"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </div>
                        
                        <div className="mb-3">
                            <label htmlFor="passwordInput" className="form-label">Password</label>
                            <input
                                id="passwordInput"
                                placeholder="Enter Your Password"
                                type="password"
                                className="form-control"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                        </div>
                        
                        <div className="d-grid gap-2 mt-4">
                            <button className="btn btn-primary btn-lg" type="submit">
                                Login
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}

export default Login;