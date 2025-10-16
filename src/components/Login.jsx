import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "./Login.css";

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    if (username.trim() === "" || password.trim() === "") {
      setError("Please enter both username and password");
      return;
    }

    // simple local login check
    if (username === password) {
      localStorage.setItem("user", username);
      navigate("/dashboard");
    } else {
      setError("Invalid credentials. (Hint: username = password)");
    }
  };

  return (
    <div className="login-page d-flex align-items-center justify-content-center">
      <div className="login-container p-5 rounded shadow-lg text-light">
        <h2 className="text-center mb-4 fw-bold">Welcome Back 👋</h2>
        <form onSubmit={handleLogin}>
          {error && <div className="alert alert-danger">{error}</div>}

          <div className="mb-3">
            <label className="form-label fw-semibold">Username</label>
            <input
              type="text"
              className="form-control"
              placeholder="Enter username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>

          <div className="mb-4">
            <label className="form-label fw-semibold">Password</label>
            <input
              type="password"
              className="form-control"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button
            type="submit"
            className="btn btn-warning w-100 fw-semibold"
          >
            Login
          </button>
        </form>

        <p className="text-center mt-4 mb-0">
          Don’t have an account?{" "}
          <a href="#" className="text-warning text-decoration-none">
            Register
          </a>
        </p>
      </div>
    </div>
  );
};

export default Login;
