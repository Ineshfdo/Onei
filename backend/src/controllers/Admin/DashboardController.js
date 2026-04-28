import { query } from "../../config/db.js";

// Fetch dashboard statistics
export const getDashboardStats = async (req, res) => {
    try {
        const productStats = await query("SELECT COUNT(*) as total FROM products");
        const userStats = await query("SELECT COUNT(*) as total FROM users WHERE role = 'user'");
        const orderStats = await query("SELECT COUNT(*) as total FROM orders");
        
        let acceptedOrders = 0;
        let acceptedTotalValue = 0;
        try {
            const acceptedResult = await query("SELECT COUNT(*) as total, SUM(total_amount) as total_value FROM accepted_orders");
            acceptedOrders = acceptedResult[0].total || 0;
            acceptedTotalValue = acceptedResult[0].total_value || 0;
        } catch (err) {
            console.log("accepted_orders table may not exist yet.");
        }

        res.status(200).json({
            success: true,
            data: {
                totalProducts: productStats[0].total,
                registeredCustomers: userStats[0].total,
                totalOrders: orderStats[0].total,
                acceptedOrders,
                acceptedTotalValue
            }
        });
    } catch (error) {
        console.error("Dashboard stats error:", error);
        res.status(500).json({ success: false, message: "Failed to fetch dashboard stats" });
    }
};

// Fetch latest records for dashboard
export const getDashboardLatest = async (req, res) => {
    try {
        const latestProducts = await query("SELECT * FROM products ORDER BY id DESC LIMIT 5");
        const latestOrders = await query("SELECT * FROM orders ORDER BY id DESC LIMIT 5");
        const latestUsers = await query("SELECT * FROM users WHERE role = 'user' ORDER BY id DESC LIMIT 5");
        const latestFeedback = await query("SELECT * FROM contact_us ORDER BY id DESC LIMIT 5");

        res.status(200).json({
            success: true,
            data: {
                latestProducts,
                latestOrders,
                latestUsers,
                latestFeedback
            }
        });
    } catch (error) {
        console.error("Dashboard latest data error:", error);
        res.status(500).json({ success: false, message: "Failed to fetch latest dashboard data" });
    }
};
