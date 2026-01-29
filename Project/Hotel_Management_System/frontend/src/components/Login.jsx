// Modified Login.jsx (Final Code with Centering Fix)

import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { FaUserLock } from "react-icons/fa";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  
  const navigate = useNavigate(); 

  const loginUser = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      setError("Please fill all fields");
      return;
    }
    try {
      const response = await axios.post(
        "http://localhost:5000/api/v1/auth/login",
        { email, password }
      );
      const { role } = response.data.user;
      sessionStorage.setItem("token", response.data.token);
      sessionStorage.setItem("role", String(role)); 
      setError("");

      if (Number(role) === 1) {
        navigate("/dashboard", { replace: true }); 
      } else {
        navigate("/home", { replace: true });
      }

    } catch (err) {
      setError(err.response?.data?.message || "Invalid email or password");
    }
  };

  // 💡 INLINE STYLE CHANGES
  const customStyles = {
    card: { 
      minWidth: "360px", 
      maxWidth: "400px", 
      transition: "transform 0.3s ease-in-out",
      border: 'none' 
    },
    heading: {
      background: "linear-gradient(90deg, #dc3545, #ff7875)",
      WebkitBackgroundClip: "text", 
      color: "transparent"
    },
    // 🟢 CENTERING FIX: minHeight ko style object mein daal diya
    centeringWrapper: {
        minHeight: '100vh' 
    }
  };


  return (
    // 🎯 CHANGES:
    // 1. vh-100 class hata di gayi.
    // 2. centeringWrapper style ko apply kiya gaya.
    <div 
      className="d-flex justify-content-center align-items-center bg-light" 
      style={customStyles.centeringWrapper}
    >
      {/* Card: Centered and styled with shadow */}
      <div className="card p-5 shadow-lg animate__animated animate__fadeInUp" style={customStyles.card}>
        
        {/* Heading Section */}
        <div className="text-center mb-5">
          {/* Icon Color matched with button */}
          <FaUserLock size={45} className="text-danger mb-3" />
          <h2 className="fw-bolder" style={customStyles.heading}>
             LOGIN
          </h2>
          <p className="text-muted mt-2">Access your control panel</p>
        </div>

        {error && (
          <div className="alert alert-danger text-center py-2">{error}</div>
        )}

        {/* Form */}
        <form onSubmit={loginUser} noValidate>
          <div className="mb-4">
            <input
              type="email"
              className="form-control form-control-lg" // Larger input size
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="mb-4">
            <input
              type="password"
              className="form-control form-control-lg" // Larger input size
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button className="btn btn-danger w-100 fw-bold btn-lg mt-3" type="submit">
            Login
          </button>
        </form>
      </div>
    </div>
  );
}

export default Login;