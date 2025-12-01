import nodemailer from "nodemailer";

import { EMAIL_PASSWORD } from "./env.js";

export const accountEmail = "rakshitpoonia2004@gmail.com";

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "rakshitpoonia2004@gmail.com",
    pass: EMAIL_PASSWORD,
  },
  // Connection timeout settings (in milliseconds)
  // Significantly increased timeouts for cloud environments like Render
  connectionTimeout: 90000, // 90 seconds - time to establish connection
  socketTimeout: 90000, // 90 seconds - time to wait for server response
  greetingTimeout: 60000, // 60 seconds - time to wait for SMTP greeting
  // Connection pool settings for better reliability
  pool: true, // Use connection pooling to reuse connections
  maxConnections: 2, // Reduced to avoid overwhelming Gmail
  maxMessages: 10, // Reduced to refresh connections more often
  // Additional settings for better reliability
  secure: true, // Use TLS
  requireTLS: true, // Require TLS connection
  tls: {
    // Don't fail on invalid certificates (sometimes needed for cloud environments)
    rejectUnauthorized: false,
  },
});

export default transporter;
