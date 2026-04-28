import Product from "../../../models/Product.js";
import { query } from "../../../config/db.js";

export async function updateProduct (req, res) {
  try {
 
    const { id } = req.params; 
    const { name, description, price, category, subcategory, ram, storage } = req.body;
 
    const findSql = `SELECT * FROM ${Product.table} WHERE id = ?`;
 
    const findResult = await query(findSql, [id]);
    const existingProduct = findResult[0];

    if (!existingProduct) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }
    // Creates update object using allowed fields from request body data.
     const updateData = {};
     Product.fillable.forEach((key) => {
      if (req.body[key] !== undefined) {
        updateData[key] = req.body[key];
      }
    });

     if (req.file) {
      updateData.image = `/uploads/products/${req.file.filename}`;
    }
    // Builds SQL update fields string with placeholders for allowed keys.
     const fields = Object.keys(updateData)
      .filter((key) => Product.fillable.includes(key))
      .map((key) => `${key} = ?`)
      .join(", ");

    // Collects values array matching allowed keys for SQL query execution.
    const values = Object.keys(updateData)
      .filter((key) => Product.fillable.includes(key))
      .map((key) => updateData[key]);
    
    if (fields.length === 0) {
      return res.status(400).json({
        success: false,
        message: "No valid fields to update",
      });
    }

    const updateSql = `UPDATE ${Product.table} SET ${fields} WHERE id = ?`;
    const result = await query(updateSql, [...values, id]);
 
    res.status(200).json({
      success: true,
      message: "Product updated successfully",
    });
  } catch (error) {
    console.error("Error updating product: ", error);
    res.status(500).json({
      success: false,
      message: "Server Error: Could not update product",
      error: error.message,
    });
  }
};
