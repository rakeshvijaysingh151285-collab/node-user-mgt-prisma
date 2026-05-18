import { Router } from 'express';
import { authController } from '../controllers/authController';
import { validateRequest } from '../middleware/validation';
import { registerSchema, loginSchema } from '../validators';
import { authenticate } from '../middleware/auth';
import multer from 'multer';
import { config } from '../config';
import path from 'path';
import { generateFilename } from '../utils/fileHandler';

const router = Router();

// Configure multer for image upload
const storage = multer.diskStorage({
  destination: config.upload.uploadDir,
  filename: (req, file, cb) => {
    cb(null, generateFilename(file.originalname));
  },
});

const fileFilter = (req: any, file: Express.Multer.File, cb: multer.FileFilterCallback) => {
  if (config.upload.allowedFileTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error('Invalid file type'));
  }
};

const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: config.upload.maxFileSize },
});

// Public routes
router.post('/register', upload.single('avatar'), validateRequest(registerSchema), authController.register.bind(authController));
router.post('/login', validateRequest(loginSchema), authController.login.bind(authController));
router.post('/refresh-token', authController.refreshToken.bind(authController));

// Protected routes
router.post('/logout', authenticate, authController.logout.bind(authController));

export default router;
