import { Request, Response, NextFunction } from 'express';
import { verifyToken } from '../utils/jwt';

declare global {
  namespace Express {
    interface Request {
      userId?: string;
      email?: string;
    }
  }
}

export const authenticate = (req: Request, res: Response, next: NextFunction): void => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      res.status(401).json({
        success: false,
        statusCode: 401,
        message: 'No token provided',
        data: null,
      });
      return;
    }

    const token = authHeader.slice(7);
    const decoded = verifyToken(token);

    req.userId = decoded.id;
    req.email = decoded.email;

    next();
  } catch (error) {
    res.status(401).json({
      success: false,
      statusCode: 401,
      message: 'Invalid or expired token',
      data: null,
    });
  }
};

export const errorHandler = (
  error: Error,
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  console.error('[ERROR]', error.message);

  const statusCode = (error as any).statusCode || 500;
  const message = error.message || 'Internal server error';

  res.status(statusCode).json({
    success: false,
    statusCode,
    message,
    data: null,
  });
};
