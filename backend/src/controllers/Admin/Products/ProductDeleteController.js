import Product from "../../../models/Product.js";
import { query } from "../../../config/db.js";


 
export async function deleteProduct (req, res) {
  try {
 
    const { id } = req.params;
    
    const findSql = `SELECT * FROM ${Product.table} WHERE id = ?`;
    const findResult = await query(findSql, [id]);
    const existingProduct = findResult[0];

    if (!existingProduct) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    const deleteSql = `DELETE FROM ${Product.table} WHERE id = ?`;
    const result = await query(deleteSql, [id]);

    if (result.affectedRows === 0) {
      return res.status(400).json({
        success: false,
        message: "Failed to delete product",
      });
    }

    res.status(200).json({
      success: true,
      message: "Product deleted successfully",
    });
  } catch (error) {
    console.error("Error deleting product: ", error);
    res.status(500).json({
      success: false,
      message: "Server Error: Could not delete product",
      error: error.message,
    });
  }
};
