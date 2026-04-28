import Product from "../../models/Product.js";
import { query } from "../../config/db.js";

// Controller to fetch all unique categories from products
export async function getCategories(req, res) {
  try {
    const sql = `SELECT DISTINCT category FROM ${Product.table} WHERE category IS NOT NULL AND category != ''`;
    const results = await query(sql);
    const categories = results.map(row => row.category);

    res.status(200).json({
      success: true,
      data: categories,
    });
  } catch (error) {
    console.error("Error fetching categories: ", error);
    res.status(500).json({
      success: false,
      message: "Server Error: Could not fetch categories",
      error: error.message,
    });
  }
}

// Controller to fetch products by category
export async function getProductsByCategory(req, res) {
  try {
    const { categoryName } = req.params;
    const sql = `SELECT * FROM ${Product.table} WHERE category = ?`;
    const products = await query(sql, [categoryName]);

    res.status(200).json({
      success: true,
      data: products,
    });
  } catch (error) {
    console.error("Error fetching products by category: ", error);
    res.status(500).json({
      success: false,
      message: "Server Error: Could not fetch products by category",
      error: error.message,
    });
  }
}


// Controller to fetch all products from the database for users.
export async function getAllProducts(req, res) {
  try {
    const sql = `SELECT * FROM ${Product.table}`;
    const products = await query(sql);

    res.status(200).json({
      success: true,
      data: products,
    });
  } catch (error) {
    console.error("Error fetching products: ", error);
    res.status(500).json({
      success: false,
      message: "Server Error: Could not fetch products",
      error: error.message,
    });
  }
};

// Controller to fetch a specific product's details for users.
export async function getProductById(req, res) {
  try {
    const { id } = req.params;
    const sql = `SELECT * FROM ${Product.table} WHERE id = ?`;
    const results = await query(sql, [id]);
    const product = results[0];

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    res.status(200).json({
      success: true,
      data: product,
    });
  } catch (error) {
    console.error("Error fetching product by ID: ", error);
    res.status(500).json({
      success: false,
      message: "Server Error: Could not fetch product details",
      error: error.message,
    });
  }
};

