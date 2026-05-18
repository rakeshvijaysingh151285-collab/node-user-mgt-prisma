import express, { Request, Response, NextFunction } from 'express';
import cors from 'cors';
import { config } from './config';
import { ensureUploadDir } from './utils/fileHandler';
import { errorHandler } from './middleware/auth';
import authRoutes from './routes/authRoutes';
import userRoutes from './routes/userRoutes';
import { eventService } from './events';

const app = express();

// Ensure upload directory exists
ensureUploadDir();

// Middleware
app.use(cors(config.cors));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve uploaded files
app.use('/uploads', express.static(config.upload.uploadDir));

// Health check
app.get('/health', (req: Request, res: Response) => {
  res.json({ status: 'OK', timestamp: new Date() });
});

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);

// Setup event listeners
eventService.onUserRegistered((event) => {
  console.log(`[AUDIT] User registered: ${event.email}`);
});

eventService.onUserLogin((event) => {
  console.log(`[AUDIT] User logged in: ${event.email} from IP: ${event.ipAddress}`);
});

eventService.onUserLogout((event) => {
  console.log(`[AUDIT] User logged out: ${event.userId}`);
});

eventService.onImageUploaded((event) => {
  console.log(`[AUDIT] Image uploaded: ${event.filename} by user: ${event.userId}`);
});

eventService.onUserDeleted((event) => {
  console.log(`[AUDIT] User deleted: ${event.email}`);
});

// 404 handler
app.use((req: Request, res: Response) => {
  res.status(404).json({
    success: false,
    statusCode: 404,
    message: 'Route not found',
    data: null,
  });
});

// Error handler
app.use(errorHandler);

// Start server
const PORT = config.port;

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log(`📝 Environment: ${config.nodeEnv}`);
  console.log(`📁 Upload directory: ${config.upload.uploadDir}`);
});
