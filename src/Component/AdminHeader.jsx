import React from 'react';
import { useNavigate } from 'react-router-dom';

const AdminHeader = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    // Remove admin session from localStorage
    localStorage.removeItem("adminLoggedIn");
    // Redirect to Admin login page
    navigate("/AdminLogin");
  };

  return (
    <>
      <header className="admin-head">
        <div className="admin-logo-name">
          <h2>Tourism Management System</h2>
        </div>
        <div className="admin-logo">
          <span><i className="fa fa-user"></i></span>
          <span className="al-name">
            <h3>Welcome</h3>
            <h5>Administrator</h5>
          </span>
          <span><i className="fa fa-angle-down"></i></span>
          <ul className="admin-menu">
            <li><a href="profile.html">Profile <i className="fa fa-user"></i></a></li>
            <li>
              <a href="#" onClick={handleLogout}>
                Logout <i className="fa fa-sign-out"></i>
              </a>
            </li>
          </ul>
        </div>
      </header>
    </>
  );
};

export default AdminHeader;
