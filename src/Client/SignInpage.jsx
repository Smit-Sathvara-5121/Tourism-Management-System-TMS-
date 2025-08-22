import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const SignInpage = () => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate()
  const handleSignUp = async () => {
    try {
      const response = await axios.post("http://localhost:8080/user/signup", {
        username,
        email,
        password,
      });

      if (response.status === 200) {
        alert("Account created successfully!");
        navigate("/login")
      }
    } catch (error) {
      console.error(error);
      alert("Something went wrong during signup.");
    }
  };

  return (
    <>
      <div className="signinbody">
        <div className="signincard">
          <h2>Create Account</h2>
          <p>Sign up to get started</p>

          <input
            type="text"
            placeholder="UserName"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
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

          <button onClick={handleSignUp}>Sign Up</button>

          <div className="signinlogin-link">
            Already have an account? <a href="/login">Log in</a>
          </div>
        </div>
      </div>
    </>
  );
};

export default SignInpage;
