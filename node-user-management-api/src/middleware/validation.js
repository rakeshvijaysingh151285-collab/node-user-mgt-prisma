const { errorResponse } = require('../utils/response');

/**
 * Request Validation Middleware
 */
const validateRequest = (schema) => {
  return (req, res, next) => {
    const { error, value } = schema.validate(req.body, {
      abortEarly: false
    });

    if (error) {
      const errors = error.details.map(detail => ({
        field: detail.path.join('.'),
        message: detail.message
      }));
      return res.status(400).json(
        errorResponse(400, 'Validation Error', JSON.stringify(errors))
      );
    }

    req.body = value;
    next();
  };
};

module.exports = {
  validateRequest
};
