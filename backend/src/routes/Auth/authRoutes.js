import express from "express";
import { signup, login, logout, googleAuth } from "../../controllers/Auth/AuthController.js";

const router = express.Router();

// Signup
router.post("/signup", signup);

// Login
router.post("/login", login);

// Logout
router.post("/logout", logout);

// Google Auth
router.post("/google", googleAuth);

export default router;
