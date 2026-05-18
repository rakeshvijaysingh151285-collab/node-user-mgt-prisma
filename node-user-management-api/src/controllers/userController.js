const { userService } = require('../services/userService');
const { successResponse, errorResponse } = require('../utils/response');

/**
 * User Controller
 */
class UserController {
  async getMe(req, res) {
    try {
      const userId = req.userId;
      const user = await userService.getUserById(userId);
      return res.status(200).json(successResponse(200, 'User retrieved', user));
    } catch (error) {
      return res.status(500).json(errorResponse(500, 'Error retrieving user', error.message));
    }
  }

  async getAll(req, res) {
    try {
      const pagination = {
        page: parseInt(req.query.page) || 1,
        limit: parseInt(req.query.limit) || 10,
        search: req.query.search
      };
      const result = await userService.getAllUsers(pagination);
      return res.status(200).json(successResponse(200, 'Users retrieved', result));
    } catch (error) {
      return res.status(500).json(errorResponse(500, 'Error retrieving users', error.message));
    }
  }

  async getById(req, res) {
    try {
      const { id } = req.params;
      const user = await userService.getUserById(id);
      if (!user) {
        return res.status(404).json(errorResponse(404, 'User not found'));
      }
      return res.status(200).json(successResponse(200, 'User retrieved', user));
    } catch (error) {
      return res.status(500).json(errorResponse(500, 'Error retrieving user', error.message));
    }
  }

  async update(req, res) {
    try {
      const userId = req.userId;
      const updated = await userService.updateUser(userId, req.body);
      return res.status(200).json(successResponse(200, 'User updated', updated));
    } catch (error) {
      return res.status(400).json(errorResponse(400, 'Error updating user', error.message));
    }
  }

  async delete(req, res) {
    try {
      const userId = req.userId;
      await userService.deleteUser(userId);
      return res.status(200).json(successResponse(200, 'User deleted'));
    } catch (error) {
      return res.status(500).json(errorResponse(500, 'Error deleting user', error.message));
    }
  }

  async uploadImage(req, res) {
    try {
      if (!req.file) {
        return res.status(400).json(errorResponse(400, 'No image provided'));
      }
      const userId = req.userId;
      const image = await userService.addUserImage(
        userId,
        req.file.filename,
        req.file.originalname,
        req.file.mimetype,
        req.file.size
      );
      return res.status(201).json(successResponse(201, 'Image uploaded', image));
    } catch (error) {
      return res.status(400).json(errorResponse(400, 'Error uploading image', error.message));
    }
  }

  async getUserImages(req, res) {
    try {
      const userId = req.userId;
      const images = await userService.getUserImages(userId);
      return res.status(200).json(successResponse(200, 'Images retrieved', images));
    } catch (error) {
      return res.status(500).json(errorResponse(500, 'Error retrieving images', error.message));
    }
  }

  async deleteImage(req, res) {
    try {
      const { imageId } = req.params;
      await userService.deleteUserImage(imageId);
      return res.status(200).json(successResponse(200, 'Image deleted'));
    } catch (error) {
      return res.status(500).json(errorResponse(500, 'Error deleting image', error.message));
    }
  }
}

const userController = new UserController();

module.exports = {
  UserController,
  userController
};
