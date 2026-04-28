import express from "express";
import { createOrder } from "../../controllers/User/orderController.js";

const router = express.Router();

// Place an order
router.post("/create", createOrder);

export default router;
