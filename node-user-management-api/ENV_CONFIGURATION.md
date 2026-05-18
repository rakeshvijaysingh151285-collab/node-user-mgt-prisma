# Environment Configuration Guide

## Overview
This file explains all environment variables used by the API.

## Database Configuration

### DATABASE_URL
Connection string for MySQL database
```
DATABASE_URL=mysql://username:password@host:port/database_name
```

**Example**:
```
DATABASE_URL=mysql://root:password123@localhost:3306/user_management_db
```

**Format**: `mysql://[user[:password]@][host][:port][/db]`

## Server Configuration

### PORT
Port on which the server runs
```
PORT=3000
```

### NODE_ENV
Environment mode
```
NODE_ENV=development  # or production, staging, test
```

## JWT Configuration

### JWT_SECRET
Secret key for signing JWT tokens (should be long and random)
```
JWT_SECRET=your_super_secret_key_minimum_32_characters_long
```

**Important**: In production, use a strong random string:
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

### JWT_EXPIRE
Token expiration time (uses timespan format)
```
JWT_EXPIRE=7d    # 7 days
JWT_EXPIRE=24h   # 24 hours
JWT_EXPIRE=3600  # 3600 seconds
```

## File Upload Configuration

### MAX_FILE_SIZE
Maximum file size in bytes
```
MAX_FILE_SIZE=5242880  # 5MB
MAX_FILE_SIZE=10485760 # 10MB
```

### ALLOWED_FILE_TYPES
Comma-separated MIME types
```
ALLOWED_FILE_TYPES=image/jpeg,image/png,image/webp
```

### UPLOAD_DIR
Directory where uploaded files are stored
```
UPLOAD_DIR=./uploads
UPLOAD_DIR=/var/uploads  # Production
```

## Image Processing Configuration

### IMAGE_CROP_QUALITY
JPEG quality for cropped images (1-100)
```
IMAGE_CROP_QUALITY=80
```

### IMAGE_MAX_WIDTH
Maximum width after crop (pixels)
```
IMAGE_MAX_WIDTH=800
```

### IMAGE_MAX_HEIGHT
Maximum height after crop (pixels)
```
IMAGE_MAX_HEIGHT=800
```

### THUMBNAIL_WIDTH
Width for thumbnail generation (pixels)
```
THUMBNAIL_WIDTH=200
```

### THUMBNAIL_HEIGHT
Height for thumbnail generation (pixels)
```
THUMBNAIL_HEIGHT=200
```

## CORS Configuration

### CORS_ORIGIN
Allowed origins for CORS
```
CORS_ORIGIN=http://localhost:3000
CORS_ORIGIN=http://localhost:3000,http://localhost:3001,https://example.com
```

## Complete Example (.env)

```env
# Server
PORT=3000
NODE_ENV=development

# Database
DATABASE_URL=mysql://root:password@localhost:3306/user_management_db

# JWT
JWT_SECRET=your_jwt_secret_key_minimum_32_characters_change_in_production
JWT_EXPIRE=7d

# File Upload
MAX_FILE_SIZE=5242880
ALLOWED_FILE_TYPES=image/jpeg,image/png,image/webp
UPLOAD_DIR=./uploads

# Image Processing
IMAGE_CROP_QUALITY=80
IMAGE_MAX_WIDTH=800
IMAGE_MAX_HEIGHT=800
THUMBNAIL_WIDTH=200
THUMBNAIL_HEIGHT=200

# CORS
CORS_ORIGIN=http://localhost:3000

# Optional: Email Configuration
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your_email@gmail.com
SMTP_PASSWORD=your_app_password
```

## Production Configuration

For production deployment, use these recommended values:

```env
PORT=3000
NODE_ENV=production

DATABASE_URL=mysql://prod_user:strong_password@prod-db.example.com:3306/user_management_db

JWT_SECRET=<use_generated_random_key>
JWT_EXPIRE=7d

MAX_FILE_SIZE=10485760
ALLOWED_FILE_TYPES=image/jpeg,image/png,image/webp
UPLOAD_DIR=/var/www/uploads

IMAGE_CROP_QUALITY=85
IMAGE_MAX_WIDTH=1200
IMAGE_MAX_HEIGHT=1200
THUMBNAIL_WIDTH=300
THUMBNAIL_HEIGHT=300

CORS_ORIGIN=https://yourdomain.com,https://www.yourdomain.com
```

## Security Best Practices

1. **Never commit .env file** - Use `.env.example` template
2. **Use strong JWT_SECRET** - Minimum 32 characters, include special characters
3. **Restrict file uploads** - Keep MAX_FILE_SIZE reasonable
4. **Validate CORS_ORIGIN** - Only allow trusted domains
5. **Use environment-specific configs** - Different for dev, staging, production
6. **Rotate secrets regularly** - Especially JWT_SECRET in production
7. **Use HTTPS in production** - Update CORS_ORIGIN accordingly

## Environment Setup Steps

### Development

1. Copy template:
```bash
cp .env.example .env
```

2. Edit .env for your local setup:
```bash
nano .env
```

3. Ensure MySQL is running and accessible

### Production

1. Use secure methods to manage secrets (AWS Secrets Manager, Vault, etc.)
2. Never use .env file in production
3. Set environment variables directly on server
4. Use strong, randomly generated JWT_SECRET
5. Keep sensitive data out of version control

## Verifying Configuration

Test your configuration:

```bash
# Check database connection
npm run prisma:generate

# Verify env variables are loaded (add to index.ts temporarily)
console.log('Database:', config.database.url)
console.log('Port:', config.port)
console.log('Env:', config.nodeEnv)
```

## Troubleshooting

### Database Connection Fails
- Check DATABASE_URL format
- Ensure MySQL is running
- Verify username/password
- Check host and port

### JWT Token Issues
- Ensure JWT_SECRET is set
- Check JWT_EXPIRE format (7d, 24h, 3600)
- Token too short? Increase JWT_EXPIRE

### File Upload Fails
- Check UPLOAD_DIR exists and has write permissions
- Verify MAX_FILE_SIZE allows your file
- Check file MIME type in ALLOWED_FILE_TYPES

### CORS Errors
- Verify CORS_ORIGIN matches your frontend URL
- Check for trailing slashes in URLs
- Multiple origins should be comma-separated

---

See [QUICKSTART.md](./QUICKSTART.md) for setup instructions.
