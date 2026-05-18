const { authService } = require('../services/authService');
const { successResponse, errorResponse } = require('../utils/response');

/**
 * Authentication Controller
 */
class AuthController {
  async register(req, res) {
    try {
      const { email, password, firstName, lastName } = req.body;
      const data = { email, password, firstName, lastName };

      if (req.file) {
        data.avatar = req.file;
      }

      const result = await authService.register(data);
      return res.status(201).json(successResponse(201, 'User registered successfully', result));
    } catch (error) {
      return res.status(400).json(errorResponse(400, 'Registration failed', error.message));
    }
  }

  async login(req, res) {
    try {
      const { email, password } = req.body;
      const ipAddress = req.ip;
      const result = await authService.login({ email, password }, ipAddress);
      return res.status(200).json(successResponse(200, 'Login successful', result));
    } catch (error) {
      return res.status(401).json(errorResponse(401, 'Login failed', error.message));
    }
  }

  async logout(req, res) {
    try {
      const userId = req.userId;
      await authService.logout(userId);
      return res.status(200).json(successResponse(200, 'Logout successful'));
    } catch (error) {
      return res.status(500).json(errorResponse(500, 'Logout failed', error.message));
    }
  }

  async refreshToken(req, res) {
    try {
      const { refreshToken } = req.body;
      if (!refreshToken) {
        return res.status(400).json(errorResponse(400, 'Refresh token is required'));
      }
      const result = await authService.refreshAccessToken(refreshToken);
      return res.status(200).json(successResponse(200, 'Token refreshed', result));
    } catch (error) {
      return res.status(401).json(errorResponse(401, 'Token refresh failed', error.message));
    }
  }
}

const authController = new AuthController();

module.exports = {
  AuthController,
  authController
};
