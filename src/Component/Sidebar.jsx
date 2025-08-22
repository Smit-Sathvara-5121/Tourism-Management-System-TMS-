import React from "react";
import { Link } from "react-router-dom";

const Sidebar = () => {
  return (
    <>
      <section className="aside-bar">
        <div className="aadmin-icon">
          <a href="logout.html">
            <i className="fa fa-user"></i>
            <b>Admin</b>{" "}
          </a>
        </div>

        <ul className="anavbar">
          <li>
            <Link to="/admin/Dashboard">
              <i className="fa fa-gauge-high"></i> Deshboard
            </Link>
            {/* <a href="deshboard.html"> </a> */}
          </li>

          <li>
            <Link to="#">
              <i className="fa fa-list"></i> Tour-Packages
              <i className="fa fa-angle-down down"></i>
            </Link>
            <ul className="subline">
              <li>
                <Link to="/admin/Create"> create</Link>
              </li>
              <li>
                <Link to="/admin/Manage">2.Manage</Link>
              </li>
            </ul>
          </li>

          <li>
            <Link to="/admin/Manageusers">
              <i className="fa fa-people-roof"></i> Manage Users
            </Link>
          </li>

          <li>
            <Link to="/admin/Managebooking">
              <i className="fa fa-rectangle-list"></i> Manage Booking
            </Link>
          </li>

          <li>
            <Link to="/admin/Manageissues">
              <i className="fa fa-table-cells"></i> Manage Issues
            </Link>
          </li>

          <li>
            <Link to="/admin/Manageenquiries">
              <i className="fa fa-note-sticky"></i> Manage Enquiries
            </Link>
          </li>
        </ul>
      </section>
    </>
  );
};

export default Sidebar;
