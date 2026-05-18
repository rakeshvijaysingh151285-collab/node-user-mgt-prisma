import { Request, Response } from 'express';
import { userService } from '../services/userService';
import { successResponse, errorResponse } from '../utils/response';
import { cropImage, createThumbnail, deleteFile } from '../utils/fileHandler';
import path from 'path';

export class UserController {
  async getMe(req: Request, res: Response) {
    try {
      const user = await userService.getUserById(req.userId!);
      res.json(successResponse(user, 'User retrieved successfully'));
    } catch (error: any) {
      res.status(404).json(errorResponse(error.message, 404));
    }
  }

  async getAll(req: Request, res: Response) {
    try {
      const { page, limit, search, sortBy, order } = req.query;

      const result = await userService.getAllUsers({
        page: page ? parseInt(page as string) : 1,
        limit: limit ? parseInt(limit as string) : 10,
        search: search as string,
        sortBy: sortBy as string,
        order: order as 'asc' | 'desc',
      });

      res.json(successResponse(result.data, 'Users retrieved successfully'));
    } catch (error: any) {
      res.status(500).json(errorResponse(error.message, 500));
    }
  }

  async getById(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const user = await userService.getUserById(id);
      res.json(successResponse(user, 'User retrieved successfully'));
    } catch (error: any) {
      res.status(404).json(errorResponse(error.message, 404));
    }
  }

  async update(req: Request, res: Response) {
    try {
      const userId = req.userId!;
      const user = await userService.updateUser(userId, req.body);
      res.json(successResponse(user, 'User updated successfully'));
    } catch (error: any) {
      res.status(500).json(errorResponse(error.message, 500));
    }
  }

  async delete(req: Request, res: Response) {
    try {
      const userId = req.userId!;
      await userService.deleteUser(userId);
      res.json(successResponse(null, 'User deleted successfully'));
    } catch (error: any) {
      res.status(500).json(errorResponse(error.message, 500));
    }
  }

  async uploadImage(req: Request, res: Response) {
    try {
      const userId = req.userId!;

      if (!req.file) {
        res.status(400).json(errorResponse('No file uploaded', 400));
        return;
      }

      const filename = (req.file as any).filename;

      // Create thumbnail
      const thumbnailFilename = await createThumbnail(filename);

      const image = await userService.addUserImage(
        userId,
        filename,
        req.file.originalname,
        req.file.mimetype,
        req.file.size
      );

      res.status(201).json(
        successResponse(
          {
            ...image,
            thumbnail: thumbnailFilename,
          },
          'Image uploaded successfully',
          201
        )
      );
    } catch (error: any) {
      if (req.file) {
        deleteFile((req.file as any).filename);
      }
      res.status(500).json(errorResponse(error.message, 500));
    }
  }

  async cropImage(req: Request, res: Response) {
    try {
      const userId = req.userId!;
      const { imageId, top, left, width, height } = req.body;

      // Get image
      const image = await userService.getUserImages(userId).then((images) =>
        images.find((img) => img.id === imageId)
      );

      if (!image) {
        res.status(404).json(errorResponse('Image not found', 404));
        return;
      }

      // Crop image
      const croppedFilename = await cropImage(image.filename, top, left, width, height);

      // Create thumbnail from cropped image
      const thumbnailFilename = await createThumbnail(croppedFilename);

      // Update user avatar
      const updatedUser = await userService.updateUserAvatar(userId, croppedFilename, thumbnailFilename);

      // Delete original image
      deleteFile(image.filename);

      res.json(
        successResponse(
          {
            user: updatedUser,
            cropped: croppedFilename,
            thumbnail: thumbnailFilename,
          },
          'Image cropped successfully'
        )
      );
    } catch (error: any) {
      res.status(500).json(errorResponse(error.message, 500));
    }
  }

  async getUserImages(req: Request, res: Response) {
    try {
      const userId = req.userId!;
      const images = await userService.getUserImages(userId);
      res.json(successResponse(images, 'Images retrieved successfully'));
    } catch (error: any) {
      res.status(500).json(errorResponse(error.message, 500));
    }
  }

  async deleteImage(req: Request, res: Response) {
    try {
      const { imageId } = req.params;
      await userService.deleteUserImage(imageId);
      res.json(successResponse(null, 'Image deleted successfully'));
    } catch (error: any) {
      res.status(404).json(errorResponse(error.message, 404));
    }
  }
}

export const userController = new UserController();
