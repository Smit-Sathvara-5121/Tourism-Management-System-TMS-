import mongoose from "mongoose";


const HotelBookingSchema = new mongoose.Schema({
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
  createdAt: {
    type: Date,
    default: Date.now
  }
})

const HotelBooking =  new mongoose.model("HotelBooking",HotelBookingSchema)

export default HotelBooking ;