import express from "express";
import { updateProduct } from "../../controllers/Admin/Products/ProductUpdateController.js";
import { deleteProduct } from "../../controllers/Admin/Products/ProductDeleteController.js";
import { addProduct } from "../../controllers/Admin/Products/ProductAddController.js";
import upload from "../../middleware/uploadMiddleware.js";

const router = express.Router();

// Add new product
router.post("/add", upload.single("image"), addProduct);

// Update product
router.put("/update/:id", upload.single("image"), updateProduct);

// Delete product
router.delete("/delete/:id", deleteProduct);

export default router;
