import express from "express";
import { getDashboardStats, getDashboardLatest } from "../../controllers/Admin/DashboardController.js";

const router = express.Router();

router.get("/stats", getDashboardStats);
router.get("/latest", getDashboardLatest);

export default router;
