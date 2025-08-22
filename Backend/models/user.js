import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  username:String,
  email:String,
  password:String,
  createdAt:{
    type:Date,
    default:Date.now
  }

})

const User = new mongoose.model("User" , userSchema) 

export default User;