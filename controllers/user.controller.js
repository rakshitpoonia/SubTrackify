import User from "../models/user.model.js";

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
