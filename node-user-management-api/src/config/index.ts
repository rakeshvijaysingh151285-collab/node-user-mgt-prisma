import dotenv from 'dotenv';

dotenv.config();

export const config = {
  port: parseInt(process.env.PORT || '3000', 10),
  nodeEnv: process.env.NODE_ENV || 'development',
  
  // Database
  database: {
    url: process.env.DATABASE_URL || 'mysql://root:password@localhost:3306/user_management_db',
  },

  // JWT
  jwt: {
    secret: process.env.JWT_SECRET || 'your_jwt_secret_key_change_in_production',
    expire: process.env.JWT_EXPIRE || '7d',
  },

  // File Upload
  upload: {
    maxFileSize: parseInt(process.env.MAX_FILE_SIZE || '5242880', 10),
    allowedFileTypes: (process.env.ALLOWED_FILE_TYPES || 'image/jpeg,image/png,image/webp').split(','),
    uploadDir: process.env.UPLOAD_DIR || './uploads',
  },

  // Image Processing
  image: {
    quality: parseInt(process.env.IMAGE_CROP_QUALITY || '80', 10),
    maxWidth: parseInt(process.env.IMAGE_MAX_WIDTH || '800', 10),
    maxHeight: parseInt(process.env.IMAGE_MAX_HEIGHT || '800', 10),
    thumbnailWidth: parseInt(process.env.THUMBNAIL_WIDTH || '200', 10),
    thumbnailHeight: parseInt(process.env.THUMBNAIL_HEIGHT || '200', 10),
  },

  // CORS
  cors: {
    origin: process.env.CORS_ORIGIN || 'http://localhost:3000',
    credentials: true,
  },
};
