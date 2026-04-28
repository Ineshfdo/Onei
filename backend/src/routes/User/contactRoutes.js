import express from "express";
import { addContact } from "../../controllers/User/ContactController.js";

const router = express.Router();

router.post("/", addContact);

export default router;
