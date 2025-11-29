// Essential imports
import express from "express";
import cookieParser from "cookie-parser"; // Cookie parsing middleware
import cors from "cors"; // CORS middleware

// Environment configuration
import { PORT, FRONTEND_URL, NODE_ENV } from "./config/env.js";

//Note: deleted insignificant files

// Route imports
import userRouter from "./routes/user.routes.js";
import authRouter from "./routes/auth.routes.js";
import subscriptionRouter from "./routes/subscription.routes.js";
import workflowRouter from "./routes/workflow.routes.js";

// Utility and middleware imports
import connectToDatabase from "./database/mongodb.js";
import errorMiddleware from "./middlewares/error.middleware.js";
import arcjetMiddleware from "./middlewares/arcjet.middleware.js";

// Initialize express application
const app = express();

// CORS Configuration
const allowedOrigins = [
  "http://localhost:5173", // Development frontend
  ...(FRONTEND_URL ? [FRONTEND_URL] : []), // Production frontend (optional, only if set)
].filter(Boolean); // Remove any undefined values

// Log allowed origins in development for debugging
if (NODE_ENV !== "production") {
  console.log("CORS Allowed Origins:", allowedOrigins);
}

app.use(
  cors({
    origin: (origin, callback) => {
      // Allow requests with no origin (like mobile apps, curl requests, or Upstash webhooks)
      if (!origin) return callback(null, true);
      
      if (allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        // In production, log blocked origins for debugging
        if (NODE_ENV === "production") {
          console.log(`CORS blocked origin: ${origin}`);
        }
        callback(new Error("Not allowed by CORS"));
      }
    },
    credentials: true, // Allow credentials (cookies, authorization headers, etc)
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"], // Allowed methods
    allowedHeaders: ["Content-Type", "Authorization"], // Allowed headers
  })
);

// Middleware Setup
app.use(express.json()); // Parse JSON request bodies
app.use(express.urlencoded({ extended: false })); // Parse URL-encoded bodies
app.use(cookieParser()); // Parse cookies

// Route Registration (API Endpoints)
// Workflow routes must be registered BEFORE arcjet middleware to allow Upstash webhooks
app.use("/workflows", workflowRouter); // Workflow/reminder routes (no auth/arcjet protection)

// placed after workflow routes to protect all other routes
app.use(arcjetMiddleware); // Rate limiting and bot protection

// Protected routes
app.use("/auth", authRouter); // Authentication routes
app.use("/users", userRouter); // User management routes
app.use("/subscriptions", subscriptionRouter); // Subscription routes

// Error handling middleware (must be last)
app.use(errorMiddleware);

// Base route
app.get("/", (req, res) => {
  res.send("Welcome to the Subscription Tracker API!");
});

// Start server and connect to database
app.listen(PORT, async () => {
  console.log(
    `Subscription Tracker API is running on http://localhost:${PORT}`
  );

  await connectToDatabase();
});

export default app;
