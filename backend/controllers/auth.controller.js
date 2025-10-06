import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

import User from "../models/user.model.js";
import { JWT_SECRET, JWT_EXPIRES_IN } from "../config/env.js";

// req.body is an object containing data from client (POST request)
export const signUp = async (req, res, next) => {
  const session = await mongoose.startSession(); // Create MongoDB session for transaction
  session.startTransaction(); // Start transaction for data consistency

  try {
    const { name, email, password } = req.body; // Get user data from request

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      const error = new Error("User already exists");
      error.statusCode = 409; // Conflict status code
      throw error;
    }

    // Hash password for security
    const salt = await bcrypt.genSalt(10); // Generate salt with 10 rounds
    const hashedPassword = await bcrypt.hash(password, salt); // Hash password with salt

    // Create new user with transaction
    const newUsers = await User.create(
      [{ name, email, password: hashedPassword }],
      { session } // Use transaction session
    );

    // Generate JWT token for authentication
    const token = jwt.sign(
      { userId: newUsers[0]._id }, // Payload with user ID
      JWT_SECRET, // Secret key for signing
      { expiresIn: JWT_EXPIRES_IN } // Token expiration time
    );

    // Commit transaction if everything is successful
    await session.commitTransaction();
    session.endSession();

    // Send success response
    res.status(201).json({
      success: true,
      message: "User created successfully",
      data: {
        token,
        user: newUsers[0],
      },
    });
  } catch (error) {
    // Rollback transaction if any error occurs
    await session.abortTransaction();
    session.endSession();
    next(error); // Pass error to error middleware
  }
};

export const signIn = async (req, res, next) => {
  try {
    const { email, password } = req.body; // Get credentials

    // Find user by email
    const user = await User.findOne({ email });
    if (!user) {
      const error = new Error("User not found");
      error.statusCode = 404;
      throw error;
    }

    // Verify password
    // bcrypt.compare() compares pwd entered in login page to hashed password in mongodb doc
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      const error = new Error("Invalid password");
      error.statusCode = 401;
      throw error;
    }

    // Generate new JWT token
    const token = jwt.sign({ userId: user._id }, JWT_SECRET, {
      expiresIn: JWT_EXPIRES_IN,
    });

    // Send success response
    res.status(200).json({
      success: true,
      message: "User signed in successfully",
      data: {
        token,
        user,
      },
    });
  } catch (error) {
    next(error); // Pass error to error middleware
  }
};

// Sign out will be mainly handled on frontend
export const signOut = async (req, res, next) => {
  try {
    res.status(200).json({
      success: true,
      message: "Successfully signed out",
    });
  } catch (error) {
    next(error);
  }
};
