import express from "express";
import { getUsers, toggleUserRole } from "../../controllers/Admin/UsersController.js";

const router = express.Router();

router.get("/", getUsers);
router.patch("/toggle-role/:id", toggleUserRole);

export default router;
