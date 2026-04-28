import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";
import { connectDB } from "./config/db.js";

// User Route Imports
import productRoutes from "./routes/User/productRoutes.js";
import subscriberRoutes from "./routes/User/subscriberRoutes.js";
import contactRoutes from "./routes/User/contactRoutes.js";
import authRoutes from "./routes/Auth/authRoutes.js";
import orderRoutes from "./routes/User/orderRoutes.js";

// Admin Route Imports
import adminProductRoutes from "./routes/Admin/productRoutes.js";
import adminDashboardRoutes from "./routes/Admin/dashboardRoutes.js";
import adminOrderRoutes from "./routes/Admin/orderRoutes.js";
import adminCustomerRoutes from "./routes/Admin/customerRoutes.js";
import adminUserRoutes from "./routes/Admin/userRoutes.js";

// Middleware Imports
import { rateLimiterMiddleware, authLimiterMiddleware } from "./middleware/rateLimiter.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(cors());
app.use(express.json());

// Expose public folder statically for image uploads
app.use(express.static(path.join(__dirname, "../public")));

// Apply Global Rate Limiting
app.use(rateLimiterMiddleware);

// User Routes
app.use("/products", productRoutes);
app.use("/subscribers", subscriberRoutes);
app.use("/contact", contactRoutes);
app.use("/auth", authLimiterMiddleware, authRoutes);
app.use("/orders", orderRoutes);  

// Admin Routes
app.use("/admin/products", adminProductRoutes);
app.use("/admin/dashboard", adminDashboardRoutes);
app.use("/admin/orders", adminOrderRoutes);
app.use("/admin/customers", adminCustomerRoutes);
app.use("/admin/users", adminUserRoutes);

connectDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server is Running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("Database connection failed: ", err);
    process.exit(1);
  });
