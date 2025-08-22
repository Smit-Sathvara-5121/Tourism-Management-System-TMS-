import express from 'express';
import Contact from '../models/contact.js'; // Assuming you have a Contact model defined

const router = express.Router();

// POST route to handle contact form submissions
router.post("/", async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;

    // Basic validation
    if (!name || !email || !subject || !message) {
      return res.status(400).json({ message: "Please fill all the fields." });
    }

    // Create a new contact document
    const newContact = new Contact({
      name,
      email,
      subject,
      message,
    });

    // Save to database
    await newContact.save();

    // Respond with a success message
    res.status(200).json({ message: "Your message has been sent successfully." });
    
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error. Please try again later." });
  }
});

router.get("/", async (req, res) => {
  try {
    // Fetch all contact messages from the database
    const contacts = await Contact.find(); // You can add filters if necessary (e.g., pagination)

    // Respond with the list of contact messages
    res.status(200).json(contacts);

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error. Please try again later." });
  }
});
export default router;
