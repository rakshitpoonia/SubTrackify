import Subscription from "../models/subscription.model.js";
import { workflowClient } from "../config/upstash.js";
import { SERVER_URL } from "../config/env.js";

/**
 * Create a new subscription
 * Requires authentication
 */
export const createSubscription = async (req, res, next) => {
  try {
    // Spread request body and add user ID from auth middleware
    const subscription = await Subscription.create({
      ...req.body, // Contains name, price, currency, frequency, etc.
      user: req.user._id, // Add authenticated user's ID to subscription
    });

    // Set up reminder workflow for the subscription
    // This is for email notifications
    let workflowRunId = null;
    
    if (!SERVER_URL) {
      console.error("SERVER_URL is not set! Workflow cannot be triggered.");
      // Continue without workflow - subscription is still created
    } else {
      try {
        const workflowUrl = `${SERVER_URL}/workflows/subscription/reminder`;
        console.log(`Triggering workflow for subscription ${subscription.id} at ${workflowUrl}`);
        
        const result = await workflowClient.trigger({
          url: workflowUrl,
          body: {
            subscriptionId: subscription.id,
          },
          headers: {
            "content-type": "application/json",
          },
          retries: 0,
        });

        workflowRunId = result.workflowRunId;
        console.log(`Workflow triggered successfully. Run ID: ${workflowRunId}`);
      } catch (workflowError) {
        // Log workflow error but don't fail subscription creation
        console.error("Failed to trigger workflow:", workflowError);
        console.error("Workflow error details:", {
          message: workflowError.message,
          stack: workflowError.stack,
          SERVER_URL: SERVER_URL,
        });
        // Continue - subscription is created even if workflow fails
      }
    }

    // Send successful response with created subscription
    res.status(201).json({
      success: true,
      data: {
        subscription,
        ...(workflowRunId && { workflowRunId }), // Only include if workflow was triggered
      },
    });
  } catch (e) {
    // Pass any errors to error handling middleware
    next(e);
  }
};

/**
 * Get all subscriptions for a specific user
 * Requires authentication
 */
export const getUserSubscriptions = async (req, res, next) => {
  try {
    // compares user ID from auth middleware with ID in request params
    if (req.user.id !== req.params.id) {
      const error = new Error("You are not the owner of this account");
      error.status = 401;
      throw error;
    }

    // Find all subscriptions belonging to the user (multiple documents)
    const subscriptions = await Subscription.find({ user: req.params.id });

    // Send successful response with found subscriptions
    res.status(200).json({
      success: true,
      data: subscriptions,
    });
  } catch (e) {
    // Pass any errors to error handling middleware
    next(e);
  }
};

/**
 * Update an existing subscription
 * Requires authentication
 */
/*
export const updateSubscription = async (req, res, next) => {
  try {
    // First find the subscription to check ownership
    const subscription = await Subscription.findById(req.params.id);

    if (!subscription) {
      const error = new Error("Subscription not found");
      error.statusCode = 404;
      throw error;
    }

    // Check if user owns this subscription
    if (subscription.user.toString() !== req.user.id) {
      const error = new Error("You can only update your own subscriptions");
      error.statusCode = 403;
      throw error;
    }

    const updates = {};

    // Name update
    if (req.body.name) {
      if (req.body.name.length < 2 || req.body.name.length > 100) {
        const error = new Error("Name must be between 2 and 100 characters");
        error.statusCode = 400;
        throw error;
      }
      updates.name = req.body.name;
    }

    // Price update
    if (req.body.price !== undefined) {
      if (req.body.price < 0) {
        const error = new Error("Price must be greater than 0");
        error.statusCode = 400;
        throw error;
      }
      updates.price = req.body.price;
    }

    // Currency update
    if (req.body.currency) {
      if (!["USD", "EUR", "INR"].includes(req.body.currency)) {
        const error = new Error("Invalid currency. Must be USD, EUR, or INR");
        error.statusCode = 400;
        throw error;
      }
      updates.currency = req.body.currency;
    }

    // Frequency update
    if (req.body.frequency) {
      if (
        !["daily", "weekly", "monthly", "yearly"].includes(req.body.frequency)
      ) {
        const error = new Error(
          "Invalid frequency. Must be daily, weekly, monthly, or yearly"
        );
        error.statusCode = 400;
        throw error;
      }
      updates.frequency = req.body.frequency;
    }

    // Category update
    if (req.body.category) {
      const validCategories = [
        "sports",
        "news",
        "entertainment",
        "lifestyle",
        "technology",
        "finance",
        "politics",
        "other",
      ];
      if (!validCategories.includes(req.body.category)) {
        const error = new Error("Invalid category");
        error.statusCode = 400;
        throw error;
      }
      updates.category = req.body.category;
    }

    // Payment method update
    if (req.body.paymentMethod) {
      updates.paymentMethod = req.body.paymentMethod;
    }

    // Status update
    if (req.body.status) {
      if (!["active", "cancelled", "expired"].includes(req.body.status)) {
        const error = new Error(
          "Invalid status. Must be active, cancelled, or expired"
        );
        error.statusCode = 400;
        throw error;
      }
      updates.status = req.body.status;
    }

    // Renewal date update
    if (req.body.renewalDate) {
      const newRenewalDate = new Date(req.body.renewalDate);
      if (newRenewalDate <= subscription.startDate) {
        const error = new Error("Renewal date must be after the start date");
        error.statusCode = 400;
        throw error;
      }
      updates.renewalDate = newRenewalDate;
    }

    // Update the subscription
    const updatedSubscription = await Subscription.findByIdAndUpdate(
      req.params.id,
      { $set: updates },
      { new: true, runValidators: true }
    );

    res.status(200).json({
      success: true,
      message: "Subscription updated successfully",
      data: updatedSubscription,
    });
  } catch (error) {
    next(error);
  }
};
*/

export const deleteSubscription = async (req, res, next) => {
  try {
    // First check if subscription exists
    const subscription = await Subscription.findById(req.params.id);

    if (!subscription) {
      const error = new Error("Subscription not found");
      error.statusCode = 404;
      throw error;
    }

    // Then check ownership
    if (subscription.user.toString() !== req.user.id) {
      const error = new Error(
        "Unauthorized - This subscription belongs to another user"
      );
      error.statusCode = 403; // Forbidden status code
      throw error;
    }

    // If both checks pass, delete the subscription
    await Subscription.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: "Subscription deleted successfully",
      data: null,
    });
  } catch (error) {
    next(error);
  }
};
