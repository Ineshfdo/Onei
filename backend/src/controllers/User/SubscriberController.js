import Subscriber from "../../models/Subscriber.js";
import { query } from "../../config/db.js";

export const addSubscriber = async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({ message: "Email is required" });
    }

    // Check if email already exists
    const existingSubscriber = await query(`SELECT * FROM ${Subscriber.table} WHERE email = ?`, [email]);
    if (existingSubscriber.length > 0) {
       return res.status(400).json({ message: "Email is already subscribed" });
    }

    // Insert new subscriber
    const columns = Subscriber.fillable.join(", ");
    const sql = `INSERT INTO ${Subscriber.table} (${columns}) VALUES (?)`;
    await query(sql, [email]);

    res.status(201).json({ message: "Thanks for subscribing" });
  } catch (error) {
    console.error("Error adding subscriber:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};
