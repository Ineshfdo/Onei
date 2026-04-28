import express from "express";
import { addSubscriber } from "../../controllers/User/SubscriberController.js";

const router = express.Router();

router.post("/", addSubscriber);

export default router;
