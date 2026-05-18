import { Request, Response } from 'express';
import { authService } from '../services/authService';
import { successResponse, errorResponse } from '../utils/response';

export class AuthController {
  async register(req: Request, res: Response) {
    try {
      const result = await authService.register({
        ...req.body,
        avatar: (req.file as any)?.filename || null,
        avatarThumbnail: null,
      });

      res.status(201).json(successResponse(result, 'User registered successfully', 201));
    } catch (error: any) {
      const statusCode = error.message.includes('already exists') ? 409 : 400;
      res.status(statusCode).json(errorResponse(error.message, statusCode));
    }
  }

  async login(req: Request, res: Response) {
    try {
      const ipAddress = req.ip;
      const result = await authService.login(req.body, ipAddress);

      res.json(successResponse(result, 'Login successful'));
    } catch (error: any) {
      res.status(401).json(errorResponse(error.message, 401));
    }
  }

  async logout(req: Request, res: Response) {
    try {
      const userId = req.userId!;
      await authService.logout(userId);

      res.json(successResponse(null, 'Logout successful'));
    } catch (error: any) {
      res.status(500).json(errorResponse(error.message, 500));
    }
  }

  async refreshToken(req: Request, res: Response) {
    try {
      const { refreshToken } = req.body;

      if (!refreshToken) {
        res.status(400).json(errorResponse('Refresh token is required', 400));
        return;
      }

      const token = await authService.refreshAccessToken(refreshToken);

      res.json(successResponse({ token }, 'Token refreshed successfully'));
    } catch (error: any) {
      res.status(401).json(errorResponse(error.message, 401));
    }
  }
}

export const authController = new AuthController();
