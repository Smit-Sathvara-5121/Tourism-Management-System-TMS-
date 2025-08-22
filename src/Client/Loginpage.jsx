import React, { useState } from "react";
import axios from "axios";

const Loginpage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    try {
      const response = await axios.post("http://localhost:8080/user/login", {
        email,
        password,
      });
  
      if (response.status === 200) {
        const token = response.data.token; // assuming your backend sends { token: "..." }
  
        if (token) {
          localStorage.setItem("token", token); //  Save token
          alert("Login successful!");
  
          // Optionally redirect
          window.location.href = "/"; // or use navigate("/") if using react-router
        } else {
          alert("Login successful but token not received!");
        }
      }
    } catch (error) {
      console.error(error);
      alert("Invalid email or password!");
    }
  };
  
  return (
    <>
      <div className="signinbody">
        <div className="signincard">
          <h2>Welcome to Tourism Management System</h2>
          <p>Login to your account</p>

          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button onClick={handleLogin}>Login</button>

          <div className="signinsignup-link loginupper">
            Don't have an account? <a href="/SignUp">Sign Up</a>
          </div>
        </div>
      </div>
    </>
  );
};

export default Loginpage;
