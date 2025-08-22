import React from 'react'


const Create = () => {
  return (
    <>
   
 
        
          <div className="bradcrum">
            <a href="deshboard.html">Home<i className="fa fa-angle-right"></i> <span>create Package</span></a>
          </div>

          <div className="grid-form1">
            <h3> Create Package</h3>
              <div className="tab-content">
             <div className="tab-pane active" id="horizontal-form">
               <form className="form-horizontal" name="package" method="post" enctype="multipart/form-data">

 <div className="form-group">
                   <label for="focusedinput" className="col-sm-2 control-label">Package Name</label>
                   <div className="col-sm-8">
                     <input type="text" className="form-control1" name="packagename" id="packagename" placeholder="  Create Package" required=""/>
                   </div>
                 </div>
 <div className="form-group">
                   <label for="focusedinput" className="col-sm-2 control-label">Package Type</label>
                   <div className="col-sm-8">
                     <input type="text" className="form-control1" name="packagetype" id="packagetype" placeholder="  Package Type eg- Family Package / Couple Package" required=""/>
                   </div>
                 </div>
 
 <div className="form-group">
                   <label for="focusedinput" className="col-sm-2 control-label">Package Location</label>
                   <div className="col-sm-8">
                     <input type="text" className="form-control1" name="packagelocation" id="packagelocation" placeholder="  Package Location" required=""/>
                   </div>
                 </div>
 
 <div className="form-group">
                   <label for="focusedinput" className="col-sm-2 control-label">Package Price in USD</label>
                   <div className="col-sm-8">
                     <input type="text" className="form-control1" name="packageprice" id="packageprice" placeholder="  Package Price is USD" required=""/>
                   </div>
                 </div>
 
 <div className="form-group">
                   <label for="focusedinput" className="col-sm-2 control-label">Package Features</label>
                   <div className="col-sm-8">
                     <input type="text" className="form-control1" name="packagefeatures" id="packagefeatures" placeholder="   Package Features Eg-free Pickup-drop facility" required=""/>
                   </div>
                 </div>		
 
 
 <div className="form-group">
                   <label for="focusedinput" className="col-sm-2 control-label">Package Details</label>
                   <div className="col-sm-8">
                     <textarea className="form-control" rows="5" cols="50" name="packagedetails" id="packagedetails" placeholder="  Package Details" required=""></textarea> 
                   </div>
                 </div>															
          <div className="form-group">
                   <label for="focusedinput" className="col-sm-2 control-label">Package Image</label>
                   <div className="col-sm-8">
                     <input type="file" name="packageimage" id="packageimage" required=""/>
                   </div>
                 </div>	
 
                 <div className="row">
       <div className="col-sm-8 col-sm-offset-2">
         <button type="submit" name="submit" className="btn-create ">Create</button>
 
         <button type="reset" className="btn-reset ">Reset</button>
       </div>
     </div>
    </form>
  </div>
   <div className="panel-footer">
   </div>
     
   </div>
    </div>
  

    
    </>
  )
}

export default Create