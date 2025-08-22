import React from 'react'


const ManageBooking = () => {
  return (
    <>
   

      
        <div className="box-container">
          <div className="bradcrum">
            <a href="deshboard.html">Home <i className="fa fa-angle-right"></i> manage Bookings</a>
          </div>
          <div className="agile-tables">
            <div className="w3l-table-info">
              <h2>Manage Bookings</h2>
                <table id="table">
              <thead>
                <tr>
                <th>BooikngID</th>
                <th>Name</th>
                <th>Mobile No.</th>
                <th>Email Id</th>
                <th>RegDate </th>
                <th>From /To </th>
                <th>Comment </th>
                <th>Status </th>
                <th>Action </th>
                </tr>
              </thead>
              <tbody>
      
                <tr>
                <td data-th="Booikn id"><span className="bt-content">#BK-2</span></td>
                <td data-th="Name"><span className="bt-content">Anuj kumar</span></td>
                <td data-th="Mobile No."><span className="bt-content">1111111111</span></td>
                <td data-th="Email Id"><span className="bt-content">anuj@gmail.com</span></td>
                <td data-th="RegDate "><span className="bt-content"><a href="update-package.php?pid=1">Manali </a></span></td>
                <td data-th="From /To "><span className="bt-content">05/18/2017 To 05/31/2017</span></td>
                  <td data-th="Comment "><span className="bt-content">"Lorem ipsum dolor sit amet, cpariatur. Excepteur sint </span></td>
                  <td data-th="Status "><span className="bt-content">Canceled by User at 2017-05-14 03:00:23</span></td>
  
  <td data-th="Action "><span className="bt-content">Cancelled</span></td>
  
                </tr>
                   
                <tr>
                <td data-th="Booikn id"><span className="bt-content">#BK-3</span></td>
                <td data-th="Name"><span className="bt-content">Anuj kumar</span></td>
                <td data-th="Mobile No."><span className="bt-content">1111111111</span></td>
                <td data-th="Email Id"><span className="bt-content">anuj@gmail.com</span></td>
                <td data-th="RegDate "><span className="bt-content"><a href="update-package.php?pid=2">Test </a></span></td>
                <td data-th="From /To "><span className="bt-content">05/16/2017 To 05/31/2017</span></td>
                  <td data-th="Comment "><span className="bt-content">casf esd sg gd gdfh df</span></td>
                  <td data-th="Status "><span className="bt-content">Canceled by you at 2017-05-14 04:34:40</span></td>
  
  <td data-th="Action "><span className="bt-content">Cancelled</span></td>
  
                </tr>
                   
                <tr>
                <td data-th="Booikn id"><span className="bt-content">#BK-4</span></td>
                <td data-th="Name"><span className="bt-content">Anuj kumar</span></td>
                <td data-th="Mobile No."><span className="bt-content">1111111111</span></td>
                <td data-th="Email Id"><span className="bt-content">anuj@gmail.com</span></td>
                <td data-th="RegDate "><span className="bt-content"><a href="update-package.php?pid=1">Manali </a></span></td>
                <td data-th="From /To "><span className="bt-content">05/16/2017 To 05/31/2017</span></td>
                  <td data-th="Comment "><span className="bt-content">dwef  fwe</span></td>
                  <td data-th="Status "><span className="bt-content">Canceled by you at 2017-05-14 03:06:39</span></td>
  
  <td data-th="Action "><span className="bt-content">Cancelled</span></td>
  
                </tr>
                   
                {/* <tr>
                <td data-th="Booikn id"><span className="bt-content">#BK-5</span></td>
                <td data-th="Name"><span className="bt-content">Anuj kumar</span></td>
                <td data-th="Mobile No."><span className="bt-content">1111111111</span></td>
                <td data-th="Email Id"><span className="bt-content">anuj@gmail.com</span></td>
                <td data-th="RegDate "><span className="bt-content"><a href="update-package.php?pid=1">Manali </a></span></td>
                <td data-th="From /To "><span className="bt-content">05/16/2017 To 05/31/2017</span></td>
                  <td data-th="Comment "><span className="bt-content">dwef  fwe</span></td>
                  <td data-th="Status "><span className="bt-content">Canceled by you at 2019-07-21 01:32:42</span></td>
  
  <td data-th="Action "><span className="bt-content">Cancelled</span></td>
  
                </tr>
                   
                <tr>
                <td data-th="Booikn id"><span className="bt-content">#BK-6</span></td>
                <td data-th="Name"><span className="bt-content">Anuj kumar</span></td>
                <td data-th="Mobile No."><span className="bt-content">1111111111</span></td>
                <td data-th="Email Id"><span className="bt-content">anuj@gmail.com</span></td>
                <td data-th="RegDate "><span className="bt-content"><a href="update-package.php?pid=2">Test </a></span></td>
                <td data-th="From /To "><span className="bt-content">05/14/2017 To 05/24/2017</span></td>
                  <td data-th="Comment "><span className="bt-content">test demo</span></td>
                  <td data-th="Status "><span className="bt-content">Canceled by you at 2017-05-14 13:28:28</span></td>
  
  <td data-th="Action "><span className="bt-content">Cancelled</span></td>
  
                </tr> */}
                   
                {/* <tr>
                <td data-th="Booikn id"><span className="bt-content">#BK-7</span></td>
                <td data-th="Name"><span className="bt-content">sarita</span></td>
                <td data-th="Mobile No."><span className="bt-content">9999999999</span></td>
                <td data-th="Email Id"><span className="bt-content">sarita@gmail.com</span></td>
                <td data-th="RegDate "><span className="bt-content"><a href="update-package.php?pid=4">Kerla</a></span></td>
                <td data-th="From /To "><span className="bt-content">05/26/2017 To 05/30/2017</span></td>
                  <td data-th="Comment "><span className="bt-content">est laborum." velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint </span></td>
                  <td data-th="Status "><span className="bt-content">Canceled by you at 2017-05-14 13:17:39</span></td>
  
  <td data-th="Action "><span className="bt-content">Cancelled</span></td>
  
                </tr>
                   
                <tr>
                <td data-th="Booikn id"><span className="bt-content">#BK-8</span></td>
                <td data-th="Name"><span className="bt-content">sarita</span></td>
                <td data-th="Mobile No."><span className="bt-content">9999999999</span></td>
                <td data-th="Email Id"><span className="bt-content">sarita@gmail.com</span></td>
                <td data-th="RegDate "><span className="bt-content"><a href="update-package.php?pid=2">Test </a></span></td>
                <td data-th="From /To "><span className="bt-content">05/27/2017 To 05/28/2017</span></td>
                  <td data-th="Comment "><span className="bt-content">ubub5u6</span></td>
                  <td data-th="Status "><span className="bt-content">Canceled by you at 2017-05-14 10:43:03</span></td>
  
  <td data-th="Action "><span className="bt-content">Cancelled</span></td>
  
                </tr> */}
                   
                {/* <tr>
                <td data-th="Booikn id"><span className="bt-content">#BK-9</span></td>
                <td data-th="Name"><span className="bt-content">Anuj Kumar</span></td>
                <td data-th="Mobile No."><span className="bt-content">4543534534</span></td>
                <td data-th="Email Id"><span className="bt-content">demo@test.com</span></td>
                <td data-th="RegDate "><span className="bt-content"><a href="update-package.php?pid=1">Manali </a></span></td>
                <td data-th="From /To "><span className="bt-content">05/19/2017 To 05/21/2017</span></td>
                  <td data-th="Comment "><span className="bt-content">demo test demo test</span></td>
                  <td data-th="Status "><span className="bt-content">Confirmed</span></td>
  
  <td data-th="Action "><span className="bt-content"><a href="manage-bookings.php?bkid=9" onclick="return confirm('Do you really want to cancel booking')">Cancel</a> / <a href="manage-bookings.php?bckid=9" onclick="return confirm('Do you really want to cancel booking')">Confirm</a></span></td>
  
                </tr>
                   
                <tr>
                <td data-th="Booikn id"><span className="bt-content">#BK-10</span></td>
                <td data-th="Name"><span className="bt-content">XYZ</span></td>
                <td data-th="Mobile No."><span className="bt-content">8888888888</span></td>
                <td data-th="Email Id"><span className="bt-content">abc@g.com</span></td>
                <td data-th="RegDate "><span className="bt-content"><a href="update-package.php?pid=5">Coorg : Tour Packages</a></span></td>
                <td data-th="From /To "><span className="bt-content">05/22/2017 To 05/24/2017</span></td>
                  <td data-th="Comment "><span className="bt-content">Lorem ipsum dolor sit amet consectetur adipisicing elit. Recusandae sit quam necessitatibus.</span></td>
                  <td data-th="Status "><span className="bt-content">Confirmed</span></td>
  
  <td data-th="Action "><span className="bt-content"><a href="manage-bookings.php?bkid=10" onclick="return confirm('Do you really want to cancel booking')">Cancel</a> / <a href="manage-bookings.php?bckid=10" onclick="return confirm('Do you really want to cancel booking')">Confirm</a></span></td>
  
                </tr>
                   
                <tr>
                <td data-th="Booikn id"><span className="bt-content">#BK-11</span></td>
                <td data-th="Name"><span className="bt-content">Anuj kumar</span></td>
                <td data-th="Mobile No."><span className="bt-content">1111111111</span></td>
                <td data-th="Email Id"><span className="bt-content">anuj@gmail.com</span></td>
                <td data-th="RegDate "><span className="bt-content"><a href="update-package.php?pid=4">Kerla</a></span></td>
                <td data-th="From /To "><span className="bt-content">2019-07-31 To 2019-08-02</span></td>
                  <td data-th="Comment "><span className="bt-content">This is sample text for testing,</span></td>
                  <td data-th="Status "><span className="bt-content">Canceled by User at 2023-05-29 11:48:40</span></td>
  
  <td data-th="Action "><span className="bt-content">Cancelled</span></td>
  
                </tr>
                   
                <tr>
                <td data-th="Booikn id"><span className="bt-content">#BK-12</span></td>
                <td data-th="Name"><span className="bt-content">Harsh Mehta</span></td>
                <td data-th="Mobile No."><span className="bt-content">8469953084</span></td>
                <td data-th="Email Id"><span className="bt-content">hdmehta1997@gmail.com</span></td>
                <td data-th="RegDate "><span className="bt-content"><a href="update-package.php?pid=1">Manali </a></span></td>
                <td data-th="From /To "><span className="bt-content">2022-11-13 To 2022-11-15</span></td>
                  <td data-th="Comment "><span className="bt-content">Ok</span></td>
                  <td data-th="Status "><span className="bt-content">Canceled by you at 2022-11-14 22:50:47</span></td>
  
  <td data-th="Action "><span className="bt-content">Cancelled</span></td>
  
                </tr> */}
                   
   
                   

           
                    </tbody>
              </table>
            </div>
          </div>
        </div>
  
   

    </>
  )
}

export default ManageBooking