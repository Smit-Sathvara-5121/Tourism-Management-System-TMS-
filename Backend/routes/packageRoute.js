import express from 'express'
import Package from '../models/Package.js'

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const respone = await Package.find({});
    res.status(200).json({ List: respone })
  } catch (error) {
    console.log(error);
    res.status(500).json({ Message: "Internal server Error" })
  }
})


export default router;