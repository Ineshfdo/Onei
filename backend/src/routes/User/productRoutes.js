import express from "express";
import { getAllProducts, getProductById, getCategories, getProductsByCategory } from "../../controllers/User/productController.js";

const router = express.Router();

// Fetch all categories
router.get("/categories", getCategories);

// Fetch products by category
router.get("/category/:categoryName", getProductsByCategory);

// Fetch all products
router.get("/", getAllProducts);

// Fetch a single product by ID
router.get("/:id", getProductById);

export default router;
