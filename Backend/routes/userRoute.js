import express from "express";
import jwt from "jsonwebtoken"; //  import JWT
import User from "../models/user.js";

const router = express.Router();

// Your JWT secret key (keep it safe!)
const JWT_SECRET = "your_jwt_secret_key_here"; //  (put in .env file later)


// POST /signup route
router.post("/signup", async (req, res) => {
  try {
    const { username, email, password } = req.body;

    if (!username || !email || !password) {
      return res.status(400).json({ message: "Please fill all fields." });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(409).json({ message: "User already exists with this email." });
    }

    const newUser = new User({
      username,
      email,
      password, // TODO: Hash password in real apps
    });

    await newUser.save();

    res.status(200).json({ message: "User created successfully." });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error. Please try again." });
  }
});


// POST /login route
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    // Find user
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "User not found" });
    }

    // Check password (later use bcrypt.compare)
    if (user.password !== password) {
      return res.status(400).json({ message: "Incorrect password" });
    }

    // Create token
    const token = jwt.sign(
      { id: user._id, email: user.email }, // payload
      JWT_SECRET, // secret key
      { expiresIn: "2h" } // token valid for 2 hours
    );

    // Send token
    res.status(200).json({
      message: "Login successful",
      token: token,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
});


export default router;
