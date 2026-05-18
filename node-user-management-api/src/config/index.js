require('dotenv').config();

const config = {
  // Server Configuration
  port: parseInt(process.env.PORT || '3000', 10),
  nodeEnv: process.env.NODE_ENV || 'development',

  // Database Configuration
  database: {
    url: process.env.DATABASE_URL || 'mysql://root:password@localhost:3306/user_management_api'
  },

  // JWT Configuration
  jwt: {
    secret: process.env.JWT_SECRET || 'your_secret_key_here_min_32_chars',
    expire: process.env.JWT_EXPIRE || '7d',
    refreshSecret: process.env.JWT_REFRESH_SECRET || 'your_refresh_secret_key_here_min_32_chars',
    refreshExpire: process.env.JWT_REFRESH_EXPIRE || '30d'
  },

  // File Upload Configuration
  upload: {
    maxFileSize: parseInt(process.env.MAX_FILE_SIZE || '5242880', 10), // 5MB
    uploadDir: process.env.UPLOAD_DIR || './uploads',
    allowedFileTypes: (process.env.ALLOWED_FILE_TYPES || 'image/jpeg,image/png,image/gif,image/webp').split(',')
  },

  // Image Processing Configuration
  image: {
    maxWidth: parseInt(process.env.MAX_IMAGE_WIDTH || '1920', 10),
    maxHeight: parseInt(process.env.MAX_IMAGE_HEIGHT || '1080', 10),
    thumbnailWidth: parseInt(process.env.THUMBNAIL_WIDTH || '200', 10),
    thumbnailHeight: parseInt(process.env.THUMBNAIL_HEIGHT || '200', 10)
  },

  // CORS Configuration
  cors: {
    origin: (process.env.CORS_ORIGIN || 'http://localhost:3000').split(',')
  }
};

module.exports = config;
