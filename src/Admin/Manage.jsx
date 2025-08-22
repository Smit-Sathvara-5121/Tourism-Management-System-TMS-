import axios from "axios";
import React, { useEffect, useState } from "react";

const Manage = () => {
  const URL = "http://localhost:8080";

  const [packageData, setPackageData] = useState([]);
  const[hotelData, setHotelData] = useState([]);

  async function PackageData() {
    axios
      .get(`${URL}/package/`)
      .then((response) => {
        if (response.status === 200) {
          const Data = response.data.List;
          setPackageData(Data);
        }
      })
      .catch((error) => {
        console.log(error);
      });
  }
  async function HotelData() {
    axios
      .get(`${URL}/hotelbooking/`)
      .then((response) => {
        if (response.status === 200) {
          const Data = response.data.List;
          setHotelData(Data);
        }
      })
      .catch((error) => {
        console.log(error);
      });
  }
  useEffect(() => {
    PackageData();
		HotelData();
		
  }, []);
  return (
    <>
      <div className="bradcrum">
        <a href="deshboard.html">
          Home <i className="fa fa-angle-right"></i> manage package
        </a>
      </div>
      <div className="agile-tables">
        <div className="w3l-table-info">
          <h2>Manage Packages</h2>
          <table id="table">
            <thead>
              <tr>
                <th>#</th>
                <th>Name</th>
                <th>Type</th>
                <th>Location</th>
                <th>Price</th>
                <th>Creation Date</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {(packageData).map((item, index) => {
                return(
									<tr key={index}>
                  <td data-th="#">
										
                    <span className="bt-content">{index + 1}</span>
                  </td>
                  <td data-th="Name">
                    <span className="bt-content"> {item.title} </span>
                  </td>
                  <td data-th="Type">
                    <span className="bt-content">General</span>
                  </td>
                  <td data-th="Location">
                    <span className="bt-content">{item.location}</span>
                  </td>
                  <td data-th="Price">
                    <span className="bt-content">{item.price} ₹</span>
                  </td>
                  <td data-th="Creation Date">
                    <span className="bt-content">2023-05-13 19:53:44</span>
                  </td>
                  <td data-th="Action">
                    <span className="bt-content">
                      <a href="update-package">
                        <button
                          type="button"
                          className="btn btn-primary btn-block"
                        >
                          View Details
                        </button>
                      </a>
                    </span>
                  </td>
                </tr>
								)
              })}
              {(hotelData).map((item, index) => {
                return(
									<tr key={index}>
                  <td data-th="#">
										
                    <span className="bt-content">{index + 6}</span>
                  </td>
                  <td data-th="Name">
                    <span className="bt-content"> {item.title} </span>
                  </td>
                  <td data-th="Type">
                    <span className="bt-content">General</span>
                  </td>
                  <td data-th="Location">
                    <span className="bt-content">{item.location}</span>
                  </td>
                  <td data-th="Price">
                    <span className="bt-content">{item.price} ₹</span>
                  </td>
                  <td data-th="Creation Date">
                    <span className="bt-content">2023-05-13 19:53:44</span>
                  </td>
                  <td data-th="Action">
                    <span className="bt-content">
                      <a href="update-package">
                        <button
                          type="button"
                          className="btn btn-primary btn-block"
                        >
                          View Details
                        </button>
                      </a>
                    </span>
                  </td>
                </tr>
								)
              })}

             
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
};

export default Manage;
