import { query } from "../../config/db.js";

// Get all pending orders
export const getOrders = async (req, res) => {
    try {
        const orders = await query("SELECT * FROM orders ORDER BY created_at DESC");
        res.status(200).json({ success: true, data: orders });
    } catch (error) {
        console.error("Failed to fetch orders:", error);
        res.status(500).json({ success: false, message: "Failed to fetch orders" });
    }
};

// Accept an order (Moves it to accepted_orders table)
export const acceptOrder = async (req, res) => {
    try {
        const { id } = req.params;
        
        // Fetch the order explicitly
        const orders = await query("SELECT * FROM orders WHERE id = ?", [id]);
        if (orders.length === 0) {
            return res.status(404).json({ success: false, message: "Order not found" });
        }
        const order = orders[0];

        // Insert into accepted_orders table
        const insertSql = `
            INSERT INTO accepted_orders 
            (id, user_id, items, total_amount, customer_name, customer_email, customer_phone, shipping_address, created_at) 
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
        `;
        
        await query(insertSql, [
            order.id, order.user_id, JSON.stringify(order.items), order.total_amount, 
            order.customer_name, order.customer_email, order.customer_phone, 
            order.shipping_address, order.created_at
        ]);

        // Delete from orders
        await query("DELETE FROM orders WHERE id = ?", [id]);

        res.status(200).json({ success: true, message: "Order accepted successfully" });
    } catch (error) {
        console.error("Failed to accept order:", error);
        res.status(500).json({ success: false, message: "Failed to accept order" });
    }
};

// Delete an order permanently
export const deleteOrder = async (req, res) => {
    try {
        const { id } = req.params;
        const result = await query("DELETE FROM orders WHERE id = ?", [id]);
        
        if (result.affectedRows === 0) {
            return res.status(404).json({ success: false, message: "Order not found" });
        }
        res.status(200).json({ success: true, message: "Order deleted successfully" });
    } catch (error) {
        console.error("Failed to delete order:", error);
        res.status(500).json({ success: false, message: "Failed to delete order" });
    }
};
