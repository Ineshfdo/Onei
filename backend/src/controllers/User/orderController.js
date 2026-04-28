import { query } from "../../config/db.js";
import { sendOrderEmail } from "../../utils/emailService.js";
import Stripe from 'stripe';
import dotenv from 'dotenv';
dotenv.config();

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

// Controller to store a new order in the database
export async function createOrder(req, res) {
  try {
    const { user_id, items, total_amount, customer_name, customer_email, customer_phone, shipping_address } = req.body;

    if (!user_id || !items || !total_amount || !customer_name || !customer_email || !customer_phone || !shipping_address) {
      return res.status(400).json({ success: false, message: "Please fill in all required shipping and order details." });
    }

    // Convert items object/array to JSON string for storage
    const itemsJson = JSON.stringify(items);

    const sql = `INSERT INTO orders (user_id, items, total_amount, customer_name, customer_email, customer_phone, shipping_address) VALUES (?, ?, ?, ?, ?, ?, ?)`;
    const result = await query(sql, [user_id, itemsJson, total_amount, customer_name, customer_email, customer_phone, shipping_address]);

    // Create Stripe Checkout Session
    const lineItems = items.map((item) => ({
      price_data: {
        currency: 'lkr',
        product_data: {
          name: item.name || 'Product',
        },
        unit_amount: Math.round(item.price * 100), // Stripe expects amount in cents/lowest denomination
      },
      quantity: item.quantity,
    }));

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: lineItems,
      mode: 'payment',
      success_url: `${process.env.FRONTEND_URL || 'http://localhost:5173'}/?payment=success`,
      cancel_url: `${process.env.FRONTEND_URL || 'http://localhost:5173'}/cart?payment=cancel`,
    });

    // Send order confirmation email asynchronously
    try {
      await sendOrderEmail({
        customer_email,
        customer_name,
        items, // Passing the original items array
        total_amount: Number(total_amount)
      });
    } catch (emailError) {
      console.error("Order email failed to send:", emailError);
      // We don't want to stop the order process just because the email failed, but we log it.
    }

    res.status(201).json({
      success: true,
      message: "Order placed successfully!",
      orderId: result.insertId,
      url: session.url
    });

  } catch (error) {
    console.error("Order creation error:", error);
    res.status(500).json({
      success: false,
      message: "Server Error: Could not process your order",
      error: error.message
    });
  }
}
