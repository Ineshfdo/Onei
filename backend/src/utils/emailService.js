import nodemailer from "nodemailer";
import dotenv from "dotenv";

dotenv.config();

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});


export const sendOrderEmail = async (orderData) => {
  const { customer_email, customer_name, items, total_amount } = orderData;

  // Formatting items for the email
  const itemsList = items.map(item => `
    <tr>
      <td style="padding: 12px; border-bottom: 1px solid #edf2f7; color: #4a5568;">${item.name}</td>
      <td style="padding: 12px; border-bottom: 1px solid #edf2f7; color: #4a5568; text-align: center;">${item.quantity}</td>
      <td style="padding: 12px; border-bottom: 1px solid #edf2f7; color: #4a5568; text-align: right;">LKR ${Number(item.price).toLocaleString()}</td>
      <td style="padding: 12px; border-bottom: 1px solid #edf2f7; color: #2d3748; text-align: right; font-weight: 600;">LKR ${(item.price * item.quantity).toLocaleString()}</td>
    </tr>
  `).join("");

  const mailOptions = {
    from: `"Onei Store" <${process.env.EMAIL_USER}>`,
    to: customer_email,
    subject: "Order Confirmation - Onei Store",
    html: `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <style>
          @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@400;600;700&display=swap');
        </style>
      </head>
      <body style="margin: 0; padding: 0; background-color: #f7fafc; font-family: 'Outfit', 'Helvetica Neue', Helvetica, Arial, sans-serif;">
        <table border="0" cellpadding="0" cellspacing="0" width="100%" style="max-width: 600px; margin: 40px auto; background-color: #ffffff; border-radius: 16px; overflow: hidden; shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);">
          <tr>
            <td style="padding: 40px 0; text-align: center; background: linear-gradient(135deg, #1a202c 0%, #2d3748 100%);">
              <h1 style="color: #ffffff; margin: 0; font-size: 28px; letter-spacing: -0.025em;">ONEI STORE</h1>
              <p style="color: #a0aec0; margin-top: 8px; font-size: 14px;">Thank you for shopping with us!</p>
            </td>
          </tr>
          <tr>
            <td style="padding: 40px;">
              <h2 style="color: #1a202c; margin-top: 0; font-size: 20px;">Hi ${customer_name},</h2>
              <p style="color: #4a5568; font-size: 16px; line-height: 24px;">We've received your order and we're getting it ready for shipment! Here's a summary of your purchase:</p>
              
              <table border="0" cellpadding="0" cellspacing="0" width="100%" style="margin-top: 32px;">
                <thead>
                  <tr style="background-color: #f8fafc;">
                    <th style="padding: 12px; text-align: left; color: #718096; font-size: 12px; text-transform: uppercase; font-weight: 700; border-bottom: 2px solid #edf2f7;">Item</th>
                    <th style="padding: 12px; text-align: center; color: #718096; font-size: 12px; text-transform: uppercase; font-weight: 700; border-bottom: 2px solid #edf2f7;">Qty</th>
                    <th style="padding: 12px; text-align: right; color: #718096; font-size: 12px; text-transform: uppercase; font-weight: 700; border-bottom: 2px solid #edf2f7;">Price</th>
                    <th style="padding: 12px; text-align: right; color: #718096; font-size: 12px; text-transform: uppercase; font-weight: 700; border-bottom: 2px solid #edf2f7;">Total</th>
                  </tr>
                </thead>
                <tbody>
                  ${itemsList}
                </tbody>
                <tfoot>
                  <tr>
                    <td colspan="3" style="padding: 24px 12px 12px; text-align: right; font-weight: 600; color: #4a5568;">Grand Total:</td>
                    <td style="padding: 24px 12px 12px; text-align: right; font-weight: 700; color: #2d3748; font-size: 20px;">LKR ${Number(total_amount).toLocaleString()}</td>
                  </tr>
                </tfoot>
              </table>

              <div style="margin-top: 32px; text-align: center;">
                <p style="color: #a0aec0; font-size: 12px; margin-bottom: 0;">© 2026 Onei Store. All rights reserved.</p>
              </div>
            </td>
          </tr>
        </table>
      </body>
      </html>
    `,
  };


  try {
    const info = await transporter.sendMail(mailOptions);
    console.log("Email sent: " + info.response);
    return info;
  } catch (error) {
    console.error("Error sending email:", error);
    throw error;
  }
};
