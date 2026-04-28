import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { query } from "../../config/db.js";
import User from "../../models/User.js";
import { OAuth2Client } from "google-auth-library";

const JWT_SECRET = process.env.JWT_SECRET || "onei_secret_key_2026";

// Helper function for strong password validation
export const isStrongPassword = (password) => {
  const minLength = 8;
  const hasCapital = /[A-Z]/.test(password);
  const hasNumber = /[0-9]/.test(password);
  const hasSpecial = /[!@#$%^&*(),.?":{}|<>]/.test(password);
  
  return password.length >= minLength && hasCapital && hasNumber && hasSpecial;
};

// Signup controller
export async function signup(req, res) {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ success: false, message: "Please fill all fields" });
    }

    if (!isStrongPassword(password)) {
      return res.status(400).json({ 
        success: false, 
        message: "Password must be at least 8 characters long and contain one uppercase letter, one number, and one special character." 
      });
    }

    // Check if user already exists
    const userExists = await query(`SELECT * FROM ${User.table} WHERE email = ?`, [email]);
    if (userExists.length > 0) {
      return res.status(400).json({ success: false, message: "User already exists with this email" });
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Create user with role 'user'
    const result = await query(`INSERT INTO ${User.table} (name, email, password, role) VALUES (?, ?, ?, 'user')`, [
      name, email, hashedPassword
    ]);
    const userId = result.insertId;

    // Generate JWT token for auto-login
    const token = jwt.sign({ id: userId, role: 'user' }, JWT_SECRET, { expiresIn: "1d" });

    // Update token in DB
    await query(`UPDATE ${User.table} SET token = ? WHERE id = ?`, [token, userId]);

    res.status(201).json({ 
      success: true, 
      message: "User registered and logged in successfully",
      data: {
        id: userId,
        name,
        email,
        role: 'user',
        token
      }
    });
  } catch (error) {
    console.error("Signup error:", error);
    res.status(500).json({ success: false, message: "Server error during signup" });
  }
}

// Login controller
export async function login(req, res) {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ success: false, message: "Please enter email and password" });
    }

    const results = await query(`SELECT * FROM ${User.table} WHERE email = ?`, [email]);
    const user = results[0];

    if (!user) {
      return res.status(400).json({ success: false, message: "Invalid credentials" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ success: false, message: "Invalid credentials" });
    }

    // Generate JWT token
    const token = jwt.sign({ id: user.id, role: user.role }, JWT_SECRET, { expiresIn: "1d" });

    // Update token in DB
    await query(`UPDATE ${User.table} SET token = ? WHERE id = ?`, [token, user.id]);

    res.status(200).json({
      success: true,
      data: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        token
      }
    });
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({ success: false, message: "Server error during login" });
  }
}

// Logout controller
export async function logout(req, res) {
  try {
    const { id } = req.body; // In a real scenario, this would come from the auth middleware/JWT

    if (!id) {
       return res.status(400).json({ success: false, message: "User ID required for logout" });
    }

    await query(`UPDATE ${User.table} SET token = NULL WHERE id = ?`, [id]);

    res.status(200).json({ success: true, message: "Logout successful" });
  } catch (error) {
    console.error("Logout error:", error);
    res.status(500).json({ success: false, message: "Server error during logout" });
  }
}

// Google Auth Controller
export async function googleAuth(req, res) {
  try {
    const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);
    const { token } = req.body;
    if (!token) {
      return res.status(400).json({ success: false, message: "Google token required" });
    }

    const ticket = await client.verifyIdToken({
      idToken: token,
      audience: process.env.GOOGLE_CLIENT_ID,
    });
    
    const payload = ticket.getPayload();
    const { email, name, sub } = payload;

    // Check if user exists
    const results = await query(`SELECT * FROM ${User.table} WHERE email = ?`, [email]);
    let user = results[0];

    if (!user) {
      // Create user since they don't exist
      const dummyPassword = await bcrypt.hash(sub + Math.random().toString(), 10);
      const insertResult = await query(`INSERT INTO ${User.table} (name, email, password, role) VALUES (?, ?, ?, 'user')`, [
        name, email, dummyPassword
      ]);
      const userId = insertResult.insertId;
      user = { id: userId, name, email, role: 'user' };
    }

    // Generate JWT token
    const jwtToken = jwt.sign({ id: user.id, role: user.role }, JWT_SECRET, { expiresIn: "1d" });

    // Update token in DB
    await query(`UPDATE ${User.table} SET token = ? WHERE id = ?`, [jwtToken, user.id]);

    res.status(200).json({
      success: true,
      message: "Google login successful",
      data: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        token: jwtToken
      }
    });

  } catch (error) {
    console.error("Google Auth error:", error);
    res.status(500).json({ success: false, message: "Server error during Google Authentication" });
  }
}
