import jwt from "jsonwebtoken";
import { JWT_SECRET } from "../config/env.js";
import User from "../models/user.model.js";

const authorize = async (req, res, next) => {
  try {
    let token;

    // Check if token exists in Authorization header
    // Extract token from the req
    if (
      req.headers.authorization &&
      req.headers.authorization.startsWith("Bearer")
    ) {
      // Extract token from "Bearer <token>"
      token = req.headers.authorization.split(" ")[1];
    }

    // If no token found, return unauthorized
    if (!token) return res.status(401).json({ message: "Unauthorized" });

    // Verify token and decode payload
    const decoded = jwt.verify(token, JWT_SECRET);

    // Find user by ID from token
    const user = await User.findById(decoded.userId);

    // If user not found, return unauthorized
    if (!user) return res.status(401).json({ message: "Unauthorized" });

    // Attach user to request object for use in following middleware/routes
    req.user = user;

    // Move to next middleware/route handler
    next();
  } catch (error) {
    // Handle token verification errors or other issues
    res.status(401).json({ message: "Unauthorized", error: error.message });
  }
};

// Get all users
export const getUsers = async (req, res, next) => {
  try {
    // Fetch all users from database
    const users = await User.find();

    // Return success response with users data
    res.status(200).json({
      success: true,
      data: users,
    });
  } catch (error) {
    // Pass any errors to error handling middleware
    next(error);
  }
};

// Get single user by ID
export const getUser = async (req, res, next) => {
  try {
    // Find user by ID and exclude password field from response
    const user = await User.findById(req.params.id).select("-password");

    // If user not found, throw error
    if (!user) {
      const error = new Error("User not found");
      error.statusCode = 404;
      throw error;
    }

    // Return success response with user data
    res.status(200).json({
      success: true,
      data: user,
    });
  } catch (error) {
    // Pass any errors to error handling middleware
    next(error);
  }
};

export default authorize;
