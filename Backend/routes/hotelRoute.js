import express from 'express'
import hotelbooking from '../models/hotelbooking.js'; // Assuming you have a Contact model defined

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const respone = await hotelbooking.find({});
    res.status(200).json({ List: respone })
  } catch (error) {
    console.log(error);
    res.status(500).json({ Message: "Internal server Error" })
  }
})


export default router;