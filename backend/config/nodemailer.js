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
  // Increased timeouts for cloud environments like Render where network latency can be higher
  connectionTimeout: 60000, // 60 seconds - time to establish connection
  socketTimeout: 60000, // 60 seconds - time to wait for server response
  greetingTimeout: 30000, // 30 seconds - time to wait for SMTP greeting
  // Connection pool settings for better reliability
  pool: true, // Use connection pooling to reuse connections
  maxConnections: 3, // Maximum number of connections in pool (conservative for Gmail)
  maxMessages: 50, // Maximum number of messages per connection before closing
});

export default transporter;
