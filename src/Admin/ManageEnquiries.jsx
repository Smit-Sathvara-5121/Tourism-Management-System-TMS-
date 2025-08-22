import React, { useState, useEffect } from "react";
import axios from "axios"; // You can also use fetch if preferred

const ManageEnquiries = () => {
  const [enquiries, setEnquiries] = useState([]);  // State to store the fetched enquiries

  useEffect(() => {
    // Fetch the enquiries when the component mounts
    const fetchEnquiries = async () => {
      try {
        const response = await axios.get("http://localhost:8080/contact/");  // Update the URL based on your backend
        setEnquiries(response.data);  // Store the enquiries in state
        console.log(response.data);
        
      } catch (error) {
        console.error("Error fetching enquiries:", error);
      }
    };

    fetchEnquiries();  // Call the fetch function
  }, []); // Empty dependency array to run this effect once on component mount

  return (
    <>
      <div className="bradcrum">
        <a href="deshboard.html">
          Home <i className="fa fa-angle-right"></i> Manage Enquiries
        </a>
      </div>
      <div className="agile-tables">
        <div className="w3l-table-info">
          <h2>Manage Enquiries</h2>
          <table id="table">
            <thead>
              <tr>
                <th>Ticket id</th>
                <th>Name</th>
                <th>Mobile No./ Email</th>
                <th>Subject</th>
                <th>Description</th>
                <th>Posting date</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {enquiries.length > 0 ? (
                enquiries.map((enquiry, index) => (
                  <tr key={index}>
                    <td>{enquiry._id}</td>
                    <td>{enquiry.name}</td>
                    <td>{enquiry.email}</td>
                    <td>{enquiry.subject}</td>
                    <td>{enquiry.message}</td>
                    <td>{enquiry.createdAt.toLocaleString()}</td>
                    <td>
                      Read
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7" style={{ textAlign: "center" }}>
                    No enquiries found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
};

export default ManageEnquiries;
