import React from 'react'

const Profile = () => {
  return (
    <>
   <section ClassName="right-side">
          <div ClassName="bradcrum">
            <a href="deshboard.html">Home <i ClassName="fa fa-angle-right"></i> profile <i ClassName="fa fa-angle-right"></i> Change Password</a>
          </div>
          <div ClassName="grid-form">
            <div ClassName="grid-form1">     
            <div ClassName="panel-body">
                    <form name="chngpwd" method="post" ClassName="form-horizontal" onsubmit="return valid();">
          
                      <div ClassName="form-group">
                        <label ClassName="col-md-2 control-label">Current Password</label>
                        <div ClassName="col-md-8">
                          <div ClassName="input-group">
                            <span ClassName="input-group-addon">
                              
                            </span>
                            <input type="password" name="password" ClassName="form-control1" id="exampleInputPassword1" placeholder=" Current Password" required=""/>
                          </div>
                        </div>
                      </div>
          
            <div ClassName="form-group">
                        <label ClassName="col-md-2 control-label">New Password</label>
                        <div ClassName="col-md-8">
                          <div ClassName="input-group">
                            <span ClassName="input-group-addon">
                             
                            </span>
                            <input type="password" ClassName="form-control1" name="newpassword" id="newpassword" placeholder=" New Password" required=""/>
                          </div>
                        </div>
                      </div>
          
            <div ClassName="form-group">
                        <label ClassName="col-md-2 control-label">Confirm Password</label>
                        <div ClassName="col-md-8">
                          <div ClassName="input-group">
                            <span ClassName="input-group-addon">
                             
                            </span>
                            <input type="password" ClassName="form-control1" name="confirmpassword" id="confirmpassword" placeholder=" Confrim Password" required=""/>
                          </div>
                        </div>
                      </div>
          
                      <div ClassName="col-sm-8 col-sm-offset-2">
                  <button type="submit" name="submit" ClassName="btn-submit">Submit</button>
                  <button type="reset" ClassName="btn-reset">Reset</button>
                </div>
              </form></div>
                
                    
            </div>
          </div>

      </section>
    </>
  )
}

export default Profile