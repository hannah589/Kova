// Error handling middleware
// Catches all errors passed through next(err)
// and sends an appropriate response to the client.

const ApiError = require("../utils/ApiError");

function apiErrorHandler(err, req, res, next) {

  // Check if the error is one of our predefined API errors
  if (err instanceof ApiError) {
    return res.status(err.code).json({
      message: err.message
    });
  }

  // Catch any unexpected errors
  console.error(err);

  return res.status(500).json({
    message: "Oops! Something went wrong. Please try again later."
  });
}

module.exports = apiErrorHandler;
