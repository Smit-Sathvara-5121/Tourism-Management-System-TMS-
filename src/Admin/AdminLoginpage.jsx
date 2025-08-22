import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const AdminLoginpage = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate(); // React Router navigation

  const handleLogin = (e) => {
    e.preventDefault();

    if (username === "admin" && password === "admin") {
      setError("");
      localStorage.setItem("adminLoggedIn", "true"); // Save admin login status
      navigate("/admin/dashboard"); // Redirect to admin dashboard
    } else {
      setError("Invalid username or password");
    }
  };

  return (
    <>
      <div className="signinbody">
        <div className="signincard">
          <h2>WELCOME ADMIN</h2>
          <p>Login to your account</p>

          <form onSubmit={handleLogin}>
            <input
              type="text"
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <button type="submit">Login</button>

            {error && <p style={{ color: "red", marginTop: "10px" }}>{error}</p>}
          </form>

          <div className="signinsignup-link loginupper">
            Don't have an account? <a href="/SignUp">Sign Up</a>
          </div>
        </div>
      </div>
    </>
  );
};

export default AdminLoginpage;
