import React from 'react'

const ManageIssues = () => {
  return (
    <>
   

<div  className="bradcrum">
  <a href="deshboard.html">Home <i  className="fa fa-angle-right"></i> Manage Issues</a>
</div>
<div  className="agile-tables">
  <div  className="w3l-table-info">
    <h2>Manage Issues</h2>
      <table id="table">
    <thead>
      <tr>
      <th>#</th>
      <th>Name</th>
      <th>Mobile No.</th>
      <th>Email Id</th>
      <th>Issues </th>
      <th>Description </th>
      <th>Posting date </th>
      <th>Action </th>
      
      </tr>
    </thead>
    <tbody>

      <tr>
      <td width="120" data-th="#"><span  className="bt-content">#004</span></td>
      <td width="50" data-th="Name"><span  className="bt-content">Anuj kumar</span></td>
        <td width="50" data-th="Mobile No."><span  className="bt-content">1111111111</span></td>
      <td width="50" data-th="Email Id"><span  className="bt-content">anuj@gmail.com</span></td>
    
      <td width="200" data-th="Issues "><span  className="bt-content">Cancellation</span></td>
      <td width="400" data-th="Description "><span  className="bt-content">Lorem ipsum dolor sit amet, consectetur adipiscing elit. </span></td>
      
        <td width="50" data-th="Posting date "><span  className="bt-content">2017-05-14 03:33:33</span></td>


<td data-th="Action "><span  className="bt-content"><a href="javascript:void(0);" onclick="popUpWindow('updateissue.php?iid=4');">View </a>
</span></td>

</tr>
         
      <tr>
      <td width="120" data-th="#"><span  className="bt-content">#005</span></td>
      <td width="50" data-th="Name"><span  className="bt-content">sarita</span></td>
        <td width="50" data-th="Mobile No."><span  className="bt-content">9999999999</span></td>
      <td width="50" data-th="Email Id"><span  className="bt-content">sarita@gmail.com</span></td>
    
      <td width="200" data-th="Issues "><span  className="bt-content">Cancellation</span></td>
      <td width="400" data-th="Description "><span  className="bt-content">tbt 3y 34y4 3y3hgg34t</span></td>
      
        <td width="50" data-th="Posting date "><span  className="bt-content">2017-05-14 10:42:14</span></td>


<td data-th="Action "><span  className="bt-content"><a href="javascript:void(0);" onclick="popUpWindow('updateissue.php?iid=5');">View </a>
</span></td>

</tr>
         
      <tr>
      <td width="120" data-th="#"><span  className="bt-content">#006</span></td>
      <td width="50" data-th="Name"><span  className="bt-content">Anuj Kumar</span></td>
        <td width="50" data-th="Mobile No."><span  className="bt-content">4543534534</span></td>
      <td width="50" data-th="Email Id"><span  className="bt-content">demo@test.com</span></td>
    
      <td width="200" data-th="Issues "><span  className="bt-content">Refund</span></td>
      <td width="400" data-th="Description "><span  className="bt-content">demo test.com demo test.comdemo test.comdemo test.comdemo test.com</span></td>
      
        <td width="50" data-th="Posting date "><span  className="bt-content">2017-05-14 13:15:37</span></td>


<td data-th="Action "><span  className="bt-content"><a href="javascript:void(0);" onclick="popUpWindow('updateissue.php?iid=6');">View </a>
</span></td>

</tr>
         
      {/* <tr>
      <td width="120" data-th="#"><span  className="bt-content">#007</span></td>
      <td width="50" data-th="Name"><span  className="bt-content">XYZ</span></td>
        <td width="50" data-th="Mobile No."><span  className="bt-content">8888888888</span></td>
      <td width="50" data-th="Email Id"><span  className="bt-content">abc@g.com</span></td>
    
      <td width="200" data-th="Issues "><span  className="bt-content">Refund</span></td>
      <td width="400" data-th="Description "><span  className="bt-content">test test ttest test ttest test . t</span></td>
      
        <td width="50" data-th="Posting date "><span  className="bt-content">2017-05-14 13:26:46</span></td>


<td data-th="Action "><span  className="bt-content"><a href="javascript:void(0);" onclick="popUpWindow('updateissue.php?iid=7');">View </a>
</span></td>

</tr>
          */}
      {/* <tr>
      <td width="120" data-th="#"><span  className="bt-content">#009</span></td>
      <td width="50" data-th="Name"><span  className="bt-content">Harsh Mehta</span></td>
        <td width="50" data-th="Mobile No."><span  className="bt-content">8469953084</span></td>
      <td width="50" data-th="Email Id"><span  className="bt-content">hdmehta1997@gmail.com</span></td>
    
      <td width="200" data-th="Issues "><span  className="bt-content">Booking Issues</span></td>
      <td width="400" data-th="Description "><span  className="bt-content">I cant book</span></td>
      
        <td width="50" data-th="Posting date "><span  className="bt-content">2022-11-14 22:58:35</span></td>


<td data-th="Action "><span  className="bt-content"><a href="javascript:void(0);" onclick="popUpWindow('updateissue.php?iid=9');">View </a>
</span></td>

</tr>
         
      <tr>
      <td width="120" data-th="#"><span  className="bt-content">#0010</span></td>
      <td width="50" data-th="Name"><span  className="bt-content">Harsh Mehta</span></td>
        <td width="50" data-th="Mobile No."><span  className="bt-content">8469953084</span></td>
      <td width="50" data-th="Email Id"><span  className="bt-content">hdmehta1997@gmail.com</span></td>
    
      <td width="200" data-th="Issues "><span  className="bt-content">Booking Issues</span></td>
      <td width="400" data-th="Description "><span  className="bt-content">I cant book</span></td>
      
        <td width="50" data-th="Posting date "><span  className="bt-content">2022-11-16 12:01:19</span></td>


<td data-th="Action "><span  className="bt-content"><a href="javascript:void(0);" onclick="popUpWindow('updateissue.php?iid=10');">View </a>
</span></td>

</tr>
         
      <tr>
      <td width="120" data-th="#"><span  className="bt-content">#0017</span></td>
      <td width="50" data-th="Name"><span  className="bt-content">Siddhi</span></td>
        <td width="50" data-th="Mobile No."><span  className="bt-content">9081803364</span></td>
      <td width="50" data-th="Email Id"><span  className="bt-content">S@gmail.com</span></td>
    
      <td width="200" data-th="Issues "><span  className="bt-content">Booking Issues</span></td>
      <td width="400" data-th="Description "><span  className="bt-content">asdfghjkl</span></td>
      
        <td width="50" data-th="Posting date "><span  className="bt-content">2024-07-17 12:40:49</span></td>


<td data-th="Action "><span  className="bt-content"><a href="javascript:void(0);" onclick="popUpWindow('updateissue.php?iid=17');">View </a>
</span></td>

</tr> */}
                 </tbody>
    </table>
  </div>
  


</div>

    </>
  )
}

export default ManageIssues