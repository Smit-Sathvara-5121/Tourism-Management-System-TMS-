import mongoose from "mongoose";

const packageSchema = new mongoose.Schema({
  image: {
    type: String
  },
  title: {
    type: String
  },
  price: {
    type: Number
  },
  discription: {
    type: String
  },
  location: {
    type: String
  },
  rating:{
    type:Number
  },
  duration:{
    type:String
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
})

const Package = new mongoose.model("Package",packageSchema)
export default Package;