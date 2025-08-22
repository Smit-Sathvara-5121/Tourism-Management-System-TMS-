import express from 'express'
import mongoose from 'mongoose'
import cors from "cors"
import bodyParser from 'body-parser'
import packageRoute from "./routes/packageRoute.js"
import userRoute from "./routes/userRoute.js"
import contactRoute from "./routes/contactRoute.js"
import hotelRoute from './routes/hotelRoute.js'

const app = express()

app.use(express.urlencoded({extended:false}))
app.use(bodyParser.json())
app.use(cors())

app.use("/package",packageRoute)
app.use("/User",userRoute)
app.use("/contact",contactRoute)
app.use("/hotelbooking", hotelRoute)

async function main() {
 await mongoose.connect("mongodb://localhost:27017/tms_db")
}

main().then(()=>{
  console.log("mongodb has connacted");
}).catch(err => {
  console.log(err)
}) 

// 
app.listen(8080, () => {
  console.log("app listening at port number 8080");
})

