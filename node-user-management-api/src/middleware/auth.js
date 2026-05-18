const { verifyToken } = require('../utils/jwt');
const { errorResponse } = require('../utils/response');

/**
 * JWT Authentication Middleware
 */
const authenticate = (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];

    if (!token) {
      return res.status(401).json(errorResponse(401, 'Unauthorized', 'No token provided'));
    }

    const decoded = verifyToken(token);
    req.userId = decoded.userId;
    req.email = decoded.email;
    next();
  } catch (error) {
    return res.status(401).json(
      errorResponse(401, 'Unauthorized', error.message || 'Invalid token')
    );
  }
};

/**
 * Global Error Handler Middleware
 */
const errorHandler = (error, req, res, next) => {
  console.error('Error:', error);
  const statusCode = error.statusCode || 500;
  const message = error.message || 'Internal Server Error';

  res.status(statusCode).json(errorResponse(statusCode, message));
};

module.exports = {
  authenticate,
  errorHandler
};
