import { query } from "../../config/db.js";

export const getCustomers = async (req, res) => {
    try {
        const customers = await query("SELECT id, name, email, created_at FROM users WHERE role = 'user' ORDER BY id DESC");
        res.status(200).json({ success: true, data: customers });
    } catch (error) {
        console.error("Failed to fetch customers:", error);
        res.status(500).json({ success: false, message: "Failed to fetch customers" });
    }
};

export const deleteCustomer = async (req, res) => {
    try {
        const { id } = req.params;
        const result = await query("DELETE FROM users WHERE id = ? AND role = 'user'", [id]);
        
        if (result.affectedRows === 0) {
            return res.status(404).json({ success: false, message: "Customer not found or cannot be deleted" });
        }
        res.status(200).json({ success: true, message: "Customer account deleted successfully" });
    } catch (error) {
        console.error("Failed to delete customer:", error);
        res.status(500).json({ success: false, message: "Failed to permanently delete customer" });
    }
};
