import Subscription from "../models/subscription.model.js";
import { workflowClient } from "../config/upstash.js";
import { SERVER_URL } from "../config/env.js";

/**
 * Create a new subscription
 * POST /api/v1/subscriptions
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
    const { workflowRunId } = await workflowClient.trigger({
      url: `${SERVER_URL}/api/v1/workflows/subscription/reminder`,
      body: {
        subscriptionId: subscription.id,
      },
      headers: {
        "content-type": "application/json",
      },
      retries: 0,
    });

    // Send successful response with created subscription
    res.status(201).json({
      success: true,
      data: {
        subscription,
        workflowRunId, // ID for tracking reminder workflow
      },
    });
  } catch (e) {
    // Pass any errors to error handling middleware
    next(e);
  }
};

/**
 * Get all subscriptions for a specific user
 * GET /api/v1/subscriptions/user/:id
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
