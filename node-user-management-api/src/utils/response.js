/**
 * Standardized API Response Formatting
 */

const successResponse = (statusCode, message, data) => {
  return {
    success: true,
    statusCode,
    message,
    data
  };
};

const errorResponse = (statusCode, message, error) => {
  return {
    success: false,
    statusCode,
    message,
    error: error || message
  };
};

module.exports = {
  successResponse,
  errorResponse
};
