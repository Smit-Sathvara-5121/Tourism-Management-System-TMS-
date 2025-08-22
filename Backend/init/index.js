import mongoose from 'mongoose'
import Package from '../models/Package.js';
import initData from './data.js'
import HotelBooking from '../models/hotelbooking.js';

async function main() {
  await mongoose.connect("mongodb://localhost:27017/tms_db")
}

main().then(()=>{
  console.log("mongodb has connacted");
  
}).catch(err => {
  console.log(err)
}) 

async function initDB(){
      await  Package.deleteMany({});
      await Package.insertMany(initData.packages);
      await HotelBooking.deleteMany({});
      await HotelBooking.insertMany(initData.hotelBookings);
      console.log("Data Initialized");
      
}
initDB();