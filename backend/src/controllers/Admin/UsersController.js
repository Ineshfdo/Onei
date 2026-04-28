import { query } from "../../config/db.js";

// Fetch all users
export const getUsers = async (req, res) => {
    try {
        const users = await query("SELECT id, name, email, role, created_at FROM users ORDER BY id DESC");
        res.status(200).json({ success: true, data: users });
    } catch (error) {
        console.error("Failed to fetch users:", error);
        res.status(500).json({ success: false, message: "Failed to fetch users" });
    }
};

// Toggle user role between 'admin' and 'user'
export const toggleUserRole = async (req, res) => {
    try {
        const { id } = req.params;
        
        // Get current role
        const rows = await query("SELECT id, role FROM users WHERE id = ?", [id]);
        if (rows.length === 0) {
            return res.status(404).json({ success: false, message: "User not found" });
        }
        
        const currentRole = rows[0].role;
        const newRole = currentRole === 'admin' ? 'user' : 'admin';
        
        await query("UPDATE users SET role = ? WHERE id = ?", [newRole, id]);
        
        res.status(200).json({ 
            success: true, 
            message: `User role changed to ${newRole}`,
            newRole
        });
    } catch (error) {
        console.error("Failed to toggle user role:", error);
        res.status(500).json({ success: false, message: "Failed to update user role" });
    }
};
