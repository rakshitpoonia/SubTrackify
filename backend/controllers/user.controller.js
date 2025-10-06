import bcrypt from "bcryptjs"; //for password hashing
import mongoose from "mongoose";
import User from "../models/user.model.js";
import Subscription from "../models/subscription.model.js";

// Get all users
export const getUsers = async (req, res, next) => {
  try {
    // Fetch all users from database
    const users = await User.find(); // returns array of all users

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

// Update user information
export const updateUser = async (req, res, next) => {
  try {
    // Check if user is updating their own profile
    if (req.user.id !== req.params.id) {
      const error = new Error("You can only update your own profile");
      error.statusCode = 403;
      throw error;
    }

    const updates = {};

    // Add name if provided
    if (req.body.name) {
      if (req.body.name.length < 2 || req.body.name.length > 50) {
        const error = new Error("Name must be between 2 and 50 characters");
        error.statusCode = 400;
        throw error;
      }
      updates.name = req.body.name;
    }

    // Add email if provided
    if (req.body.email) {
      // Check if email is valid
      if (!/\S+@\S+\.\S+/.test(req.body.email)) {
        const error = new Error("Please provide a valid email address");
        error.statusCode = 400;
        throw error;
      }
      // Check if email is already in use by another user
      const existingUser = await User.findOne({
        email: req.body.email,
        _id: { $ne: req.params.id }, // Exclude current user from check
      });
      if (existingUser) {
        const error = new Error("Email already in use");
        error.statusCode = 400;
        throw error;
      }
      updates.email = req.body.email.toLowerCase();
    }

    // Add password if provided
    if (req.body.password) {
      if (req.body.password.length < 6) {
        const error = new Error("Password must be at least 6 characters long");
        error.statusCode = 400;
        throw error;
      }
      // Hash new password
      const salt = await bcrypt.genSalt(10);
      updates.password = await bcrypt.hash(req.body.password, salt);
    }

    // Update user with new information
    const updatedUser = await User.findByIdAndUpdate(
      req.params.id,
      { $set: updates },
      { new: true, runValidators: true }
    ).select("-password"); // Exclude password from response

    if (!updatedUser) {
      const error = new Error("User not found");
      error.statusCode = 404;
      throw error;
    }

    res.status(200).json({
      success: true,
      message: "User updated successfully",
      data: updatedUser,
    });
  } catch (error) {
    next(error);
  }
};

export const deleteUser = async (req, res, next) => {
  try {
    // Check if user is deleting their own account
    if (req.user.id !== req.params.id) {
      const error = new Error("You can only delete your own account");
      error.statusCode = 403;
      throw error;
    }

    // Start a session for transaction as multiple docs will be deleted
    const session = await mongoose.startSession();
    session.startTransaction();

    try {
      // Delete all subscriptions associated with the user
      await Subscription.deleteMany({ user: req.params.id }, { session });

      // Find and delete the user
      const deletedUser = await User.findByIdAndDelete(req.params.id).session(
        session
      );

      if (!deletedUser) {
        const error = new Error("User not found");
        error.statusCode = 404;
        throw error;
      }

      // Commit the transaction
      await session.commitTransaction();
      session.endSession();

      res.status(200).json({
        success: true,
        message: "User account and all associated data deleted successfully",
        data: null,
      });
    } catch (error) {
      // If anything fails, abort the transaction
      await session.abortTransaction();
      session.endSession();
      throw error;
    }
  } catch (error) {
    next(error);
  }
};
