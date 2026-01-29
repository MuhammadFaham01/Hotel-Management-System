import React, { useState } from "react";
import axios from "axios";
import { FaUserPlus } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";

function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const navigate = useNavigate();

  const createUser = async (e) => {
    e.preventDefault();

    if (!name || !email || !password || !phone || !address) {
      setError("Please fill all fields");
      setSuccess("");
      return;
    }

    try {
      const response = await axios.post(
        "http://localhost:5000/api/v1/auth/register",
        { name, email, password, address, phone }
      );

      setSuccess("User registered successfully! Redirecting...");
      setError("");

      setTimeout(() => navigate("/login"), 1500);
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed");
      setSuccess("");
    }
  };

  // 🔥 Compact Styling
  const customStyles = {
    card: {
      minWidth: "300px",
      maxWidth: "340px", // card chorha kar diya (was 380)
      padding: "25px",
      border: 'none',
      borderRadius: "12px",
    },
    centeringWrapper: {
      minHeight: '100vh'
    },
    heading: {
      background: "linear-gradient(90deg, #dc3545, #ff7875)",
      WebkitBackgroundClip: "text",
      color: "transparent",
    },
    input: {
      padding: "8px 12px",
      fontSize: "14px"
    }
  };

  return (
    <div
      className="d-flex justify-content-center align-items-center bg-light"
      style={customStyles.centeringWrapper}
    >
      <div className="card shadow" style={customStyles.card}>

        <div className="text-center mb-4">
          <FaUserPlus size={35} className="text-danger mb-2" />
          <h3 className="fw-bold" style={customStyles.heading}>
            REGISTER
          </h3>
        </div>

        {error && <div className="alert alert-danger py-2 text-center">{error}</div>}
        {success && <div className="alert alert-success py-2 text-center">{success}</div>}

        <form onSubmit={createUser}>

          <div className="mb-3">
            <input
              type="text"
              className="form-control"
              placeholder="Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              style={customStyles.input}
            />
          </div>

          <div className="mb-3">
            <input
              type="email"
              className="form-control"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={customStyles.input}
            />
          </div>

          <div className="mb-3">
            <input
              type="password"
              className="form-control"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={customStyles.input}
            />
          </div>

          <div className="mb-3">
            <input
              type="text"
              className="form-control"
              placeholder="Phone"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              style={customStyles.input}
            />
          </div>

          <div className="mb-3">
            <input
              type="text"
              className="form-control"
              placeholder="Address"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              style={customStyles.input}
            />
          </div>

          <button className="btn btn-danger w-100 fw-bold btn-sm" type="submit">
            Register
          </button>

          <p className="text-center mt-3 small text-muted">
            Already have an account?{" "}
            <Link to="/login" className="text-danger fw-bold">Login</Link>
          </p>

        </form>
      </div>
    </div>
  );
}

export default Register;
