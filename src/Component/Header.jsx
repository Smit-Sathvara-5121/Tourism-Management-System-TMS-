import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Header() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    // Check if user is logged in (you can check token or any flag in localStorage)
    const token = localStorage.getItem("token");
    if (token) {
      setIsLoggedIn(true);
    } else {
      setIsLoggedIn(false);
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token"); // Remove token
    alert("Logout successful!");
    setIsLoggedIn(false); // Update state
    navigate("/"); // Redirect to login page
  };

  return (
    <>
      <nav className="navbar navbar-expand-lg navbar-dark ftco_navbar bg-dark ftco-navbar-light" id="ftco-navbar">
        <div className="container">
          <a className="navbar-brand" href="/">Farsu..GUJARAT</a>
          <button className="navbar-toggler" type="button" data-toggle="collapse" data-target="#ftco-nav" aria-controls="ftco-nav" aria-expanded="false" aria-label="Toggle navigation">
            <span className="oi oi-menu"></span> Menu
          </button>

          <div className="collapse navbar-collapse" id="ftco-nav">
            <ul className="navbar-nav ml-auto">
              <li className="nav-item active"><a href="/" className="nav-link">Home</a></li>
              <li className="nav-item"><a href="/About" className="nav-link">About</a></li>
              <li className="nav-item"><a href="/Tour" className="nav-link">Tour</a></li>
              <li className="nav-item"><a href="/Hotels" className="nav-link">Hotels</a></li>
              <li className="nav-item"><a href="/Blog" className="nav-link">Blog</a></li>
              <li className="nav-item"><a href="/Contact" className="nav-link">Contact</a></li>

              {!isLoggedIn ? (
                <li className="nav-item cta">
                  <a href="/login" className="nav-link"><span>Log In</span></a>
                </li>
              ) : (
                <li className="nav-item cta">
                  <button onClick={handleLogout} className="nav-link btn btn-link" style={{ color: "white", textDecoration: "none" }}>
                    <span>Logout</span>
                  </button>
                </li>
              )}
            </ul>
          </div>
        </div>
      </nav>
    </>
  );
}
