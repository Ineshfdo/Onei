import express from "express";
import { getOrders, acceptOrder, deleteOrder } from "../../controllers/Admin/OrdersController.js";

const router = express.Router();

router.get("/", getOrders);
router.post("/accept/:id", acceptOrder);
router.delete("/delete/:id", deleteOrder);

export default router;
