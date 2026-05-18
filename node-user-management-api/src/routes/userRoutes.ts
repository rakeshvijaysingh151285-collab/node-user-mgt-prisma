import { Router } from 'express';
import { userController } from '../controllers/userController';
import { authenticate } from '../middleware/auth';
import { validateRequest } from '../middleware/validation';
import { updateUserSchema, imageCropSchema, paginationSchema } from '../validators';
import multer from 'multer';
import { config } from '../config';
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

// All user routes require authentication
router.use(authenticate);

// User profile routes
router.get('/me', userController.getMe.bind(userController));
router.get('/', userController.getAll.bind(userController));
router.get('/:id', userController.getById.bind(userController));
router.put('/:id', validateRequest(updateUserSchema), userController.update.bind(userController));
router.delete('/:id', userController.delete.bind(userController));

// Image routes
router.post('/images/upload', upload.single('image'), userController.uploadImage.bind(userController));
router.post('/images/crop', validateRequest(imageCropSchema), userController.cropImage.bind(userController));
router.get('/images', userController.getUserImages.bind(userController));
router.delete('/images/:imageId', userController.deleteImage.bind(userController));

export default router;
