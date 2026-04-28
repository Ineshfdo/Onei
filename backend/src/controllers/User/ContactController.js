import Contact from "../../models/Contact.js";
import { query } from "../../config/db.js";

export const addContact = async (req, res) => {
  try {
    const { name, email, phone, message } = req.body;

    // Strict backend validation
    if (!name || name.trim() === "") {
      return res.status(400).json({ message: "Name is required" });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email)) {
      return res.status(400).json({ message: "Valid email is required" });
    }

    const phoneRegex = /^[0-9+\-()\s]{7,15}$/;
    if (!phone || !phoneRegex.test(phone)) {
      return res.status(400).json({ message: "Valid phone number is required" });
    }

    if (!message || message.trim() === "") {
      return res.status(400).json({ message: "Message is required" });
    }

    // Insert new contact using the model's table and form fields
    const columns = Contact.fillable.join(", ");
    // Generate the right amount of ? marks
    const placeholders = Contact.fillable.map(() => "?").join(", ");
    
    const sql = `INSERT INTO ${Contact.table} (${columns}) VALUES (${placeholders})`;
    await query(sql, [name, email, phone, message]);

    res.status(201).json({ message: "Message sent successfully" });
  } catch (error) {
    console.error("Error adding contact message:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};
