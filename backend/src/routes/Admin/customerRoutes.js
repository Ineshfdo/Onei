import express from "express";
import { getCustomers, deleteCustomer } from "../../controllers/Admin/CustomersController.js";

const router = express.Router();

router.get("/", getCustomers);
router.delete("/delete/:id", deleteCustomer);

export default router;
