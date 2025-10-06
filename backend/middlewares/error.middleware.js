const errorMiddleware = (err, req, res, next) => {
  try {
    // Clone error object
    let error = { ...err };
    error.message = err.message;

    // Log error for debugging
    console.error(err);

    // Handle Mongoose bad ObjectId
    if (err.name === "CastError") {
      const message = "Resource not found";
      error = new Error(message);
      error.statusCode = 404;
    }

    // Handle Mongoose duplicate key
    if (err.code === 11000) {
      const message = "Duplicate field value entered";
      error = new Error(message);
      error.statusCode = 400;
    }

    // Handle Mongoose validation error
    if (err.name === "ValidationError") {
      // Map through all validation errors to get messages
      const message = Object.values(err.errors).map((val) => val.message);
      error = new Error(message.join(", "));
      error.statusCode = 400;
    }

    // Send error response
    res.status(error.statusCode || 500).json({
      success: false,
      error: error.message || "Server Error",
    });
  } catch (error) {
    // If error handling fails, pass to default Express error handler
    next(error);
  }
};

export default errorMiddleware;
