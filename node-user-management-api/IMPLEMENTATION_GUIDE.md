# 📝 Step-by-Step Implementation Guide

## Node User Management API - Complete Implementation Walkthrough

This guide walks you through implementing the entire Node User Management API from scratch.

---

## Table of Contents

1. [Prerequisites](#prerequisites)
2. [Project Setup](#project-setup)
3. [Database Configuration](#database-configuration)
4. [Project Structure](#project-structure)
5. [Core Configuration](#core-configuration)
6. [Type Definitions](#type-definitions)
7. [Utilities Implementation](#utilities-implementation)
8. [Database Models (Prisma)](#database-models-prisma)
9. [Middleware Implementation](#middleware-implementation)
10. [Validators Implementation](#validators-implementation)
11. [Event System](#event-system)
12. [Services Implementation](#services-implementation)
13. [Controllers Implementation](#controllers-implementation)
14. [Routes Implementation](#routes-implementation)
15. [Main Application Entry](#main-application-entry)
16. [Testing & Deployment](#testing--deployment)

---

## Prerequisites

### Required Software
```bash
Node.js 16+
npm 8+
MySQL 8+
Git
Postman (optional, for API testing)
VS Code (optional, recommended)
```

### Installation Check
```bash
node --version          # Should be v16.0.0 or higher
npm --version           # Should be 8.0.0 or higher
mysql --version         # Should be 8.0 or higher
```

---

## Project Setup

### Step 1: Create Project Directory

```bash
# Navigate to projects folder
cd e:\projects

# Create new project directory
mkdir node-user-management-api
cd node-user-management-api

# Initialize Git
git init

# Create necessary directories
mkdir src
mkdir src/config
mkdir src/controllers
mkdir src/services
mkdir src/routes
mkdir src/middleware
mkdir src/validators
mkdir src/events
mkdir src/utils
mkdir src/types
mkdir prisma
mkdir uploads
```

### Step 2: Initialize npm and Install Dependencies

```bash
# Initialize npm project
npm init -y

# Install production dependencies
npm install express cors dotenv bcryptjs jsonwebtoken multer sharp joi @prisma/client

# Install development dependencies
npm install --save-dev typescript @types/node @types/express ts-node ts-node-dev @types/multer prisma

# Install additional types
npm install --save-dev @types/bcryptjs @types/jsonwebtoken @types/joi
```

### Step 3: Create Configuration Files

#### Create `tsconfig.json`
```json
{
  "compilerOptions": {
    "target": "ES2020",
    "module": "commonjs",
    "lib": ["ES2020"],
    "outDir": "./dist",
    "rootDir": "./src",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true,
    "declaration": true,
    "declarationMap": true,
    "sourceMap": true,
    "noImplicitAny": true,
    "strictNullChecks": true,
    "resolveJsonModule": true,
    "allowSyntheticDefaultImports": true
  },
  "include": ["src/**/*"],
  "exclude": ["node_modules", "dist"]
}
```

#### Create `.env.example`
```env
# Server Configuration
PORT=3000
NODE_ENV=development

# Database Configuration
DATABASE_URL=mysql://root:password@localhost:3306/user_management_api

# JWT Configuration
JWT_SECRET=your_jwt_secret_key_min_32_characters_long
JWT_EXPIRE=7d
JWT_REFRESH_SECRET=your_jwt_refresh_secret_key_min_32_characters_long
JWT_REFRESH_EXPIRE=30d

# File Upload Configuration
MAX_FILE_SIZE=5242880
UPLOAD_DIR=./uploads
ALLOWED_FILE_TYPES=image/jpeg,image/png,image/gif,image/webp

# Image Processing Configuration
MAX_IMAGE_WIDTH=1920
MAX_IMAGE_HEIGHT=1080
THUMBNAIL_WIDTH=200
THUMBNAIL_HEIGHT=200

# CORS Configuration
CORS_ORIGIN=http://localhost:3000,http://localhost:5173,http://localhost:8080
```

#### Create `.gitignore`
```
node_modules/
dist/
.env
.env.local
.env.*.local
uploads/
.vscode/
.idea/
*.log
*.swp
*.swo
.DS_Store
coverage/
.nyc_output/
```

#### Update `package.json`
```json
{
  "name": "node-user-management-api",
  "version": "1.0.0",
  "description": "Complete user management API with authentication, image upload, and event system",
  "main": "dist/index.js",
  "scripts": {
    "dev": "ts-node-dev --respawn --transpile-only src/index.ts",
    "build": "tsc",
    "start": "node dist/index.js",
    "prisma:generate": "prisma generate",
    "prisma:migrate": "prisma migrate dev",
    "prisma:studio": "prisma studio",
    "prisma:seed": "ts-node prisma/seed.ts",
    "type-check": "tsc --noEmit"
  },
  "keywords": ["api", "user-management", "authentication", "jwt", "image-upload"],
  "author": "Your Name",
  "license": "MIT",
  "dependencies": {
    "@prisma/client": "^5.7.1",
    "bcryptjs": "^2.4.3",
    "cors": "^2.8.5",
    "dotenv": "^16.3.1",
    "express": "^4.18.2",
    "joi": "^17.11.0",
    "jsonwebtoken": "^9.1.2",
    "multer": "^1.4.5-lts.1",
    "sharp": "^0.33.0"
  },
  "devDependencies": {
    "@types/bcryptjs": "^2.4.6",
    "@types/express": "^4.17.21",
    "@types/joi": "^17.2.3",
    "@types/jsonwebtoken": "^9.0.6",
    "@types/multer": "^1.4.11",
    "@types/node": "^20.10.6",
    "prisma": "^5.7.1",
    "ts-node": "^10.9.2",
    "ts-node-dev": "^2.0.0",
    "typescript": "^5.3.3"
  }
}
```

---

## Database Configuration

### Step 1: Create MySQL Database

```bash
# Connect to MySQL
mysql -u root -p

# Create database and user (in MySQL terminal)
CREATE DATABASE user_management_api;
CREATE USER 'api_user'@'localhost' IDENTIFIED BY 'secure_password';
GRANT ALL PRIVILEGES ON user_management_api.* TO 'api_user'@'localhost';
FLUSH PRIVILEGES;
EXIT;
```

### Step 2: Update `.env` File

```bash
# Copy example env file
cp .env.example .env

# Update DATABASE_URL in .env
DATABASE_URL=mysql://api_user:secure_password@localhost:3306/user_management_api
JWT_SECRET=your_very_secure_jwt_secret_key_must_be_long_and_random
JWT_REFRESH_SECRET=your_very_secure_jwt_refresh_secret_key_must_be_long_and_random
```

---

## Project Structure

### Step 1: Understand Directory Layout

```
project-root/
├── src/
│   ├── config/              # Configuration files
│   │   └── index.ts        # Central config
│   ├── controllers/         # Request handlers
│   │   ├── authController.ts
│   │   └── userController.ts
│   ├── services/            # Business logic
│   │   ├── authService.ts
│   │   └── userService.ts
│   ├── routes/              # API routes
│   │   ├── authRoutes.ts
│   │   └── userRoutes.ts
│   ├── middleware/          # Express middleware
│   │   ├── auth.ts         # JWT authentication
│   │   └── validation.ts   # Request validation
│   ├── validators/          # Joi schemas
│   │   └── index.ts
│   ├── events/              # Event system
│   │   └── index.ts
│   ├── utils/               # Utility functions
│   │   ├── jwt.ts
│   │   ├── password.ts
│   │   ├── fileHandler.ts
│   │   └── response.ts
│   ├── types/               # TypeScript types
│   │   └── index.ts
│   └── index.ts             # Application entry point
├── prisma/
│   ├── schema.prisma        # Database schema
│   └── seed.ts              # Sample data
├── uploads/                 # Uploaded files (git-ignored)
├── dist/                    # Compiled JavaScript (git-ignored)
├── package.json
├── tsconfig.json
├── .env
├── .env.example
├── .gitignore
└── database.sql             # SQL schema
```

---

## Core Configuration

### Step 1: Create `src/config/index.ts`

```typescript
import dotenv from 'dotenv';

dotenv.config();

export const config = {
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

export default config;
```

---

## Type Definitions

### Step 1: Create `src/types/index.ts`

```typescript
// Request/Response Types
export interface RegisterRequest {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  avatar?: Express.Multer.File;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface UpdateUserRequest {
  firstName?: string;
  lastName?: string;
  phone?: string;
}

export interface ImageCropRequest {
  imageId: string;
  x: number;
  y: number;
  width: number;
  height: number;
}

// Response Types
export interface AuthResponse {
  token: string;
  refreshToken: string;
  user: {
    id: string;
    email: string;
    firstName: string;
    lastName: string;
    avatar?: string;
  };
}

export interface ApiResponse<T> {
  success: boolean;
  statusCode: number;
  message: string;
  data?: T;
  error?: string;
}

export interface PaginationQuery {
  page: number;
  limit: number;
  search?: string;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

export interface JwtPayload {
  userId: string;
  email: string;
}

export interface CustomRequest extends Express.Request {
  userId?: string;
  email?: string;
  user?: {
    id: string;
    email: string;
  };
}
```

---

## Utilities Implementation

### Step 1: Create `src/utils/response.ts`

```typescript
import { ApiResponse } from '../types';

export const successResponse = <T>(
  statusCode: number,
  message: string,
  data?: T
): ApiResponse<T> => {
  return {
    success: true,
    statusCode,
    message,
    data
  };
};

export const errorResponse = <T>(
  statusCode: number,
  message: string,
  error?: string
): ApiResponse<T> => {
  return {
    success: false,
    statusCode,
    message,
    error: error || message
  };
};
```

### Step 2: Create `src/utils/jwt.ts`

```typescript
import jwt from 'jsonwebtoken';
import { config } from '../config';
import { JwtPayload } from '../types';

export const generateToken = (userId: string, email: string): string => {
  return jwt.sign({ userId, email }, config.jwt.secret, {
    expiresIn: config.jwt.expire
  });
};

export const generateRefreshToken = (userId: string): string => {
  return jwt.sign({ userId }, config.jwt.refreshSecret, {
    expiresIn: config.jwt.refreshExpire
  });
};

export const verifyToken = (token: string): JwtPayload => {
  return jwt.verify(token, config.jwt.secret) as JwtPayload;
};

export const verifyRefreshToken = (token: string): { userId: string } => {
  return jwt.verify(token, config.jwt.refreshSecret) as { userId: string };
};

export const decodeToken = (token: string) => {
  return jwt.decode(token);
};
```

### Step 3: Create `src/utils/password.ts`

```typescript
import bcryptjs from 'bcryptjs';

export const hashPassword = async (password: string): Promise<string> => {
  const salt = await bcryptjs.genSalt(10);
  return bcryptjs.hash(password, salt);
};

export const comparePassword = async (password: string, hash: string): Promise<boolean> => {
  return bcryptjs.compare(password, hash);
};
```

### Step 4: Create `src/utils/fileHandler.ts`

```typescript
import sharp from 'sharp';
import fs from 'fs/promises';
import path from 'path';
import { config } from '../config';

export const ensureUploadDir = async (): Promise<void> => {
  try {
    await fs.mkdir(config.upload.uploadDir, { recursive: true });
  } catch (error) {
    console.error('Error creating upload directory:', error);
  }
};

export const generateFilename = (originalname: string): string => {
  const timestamp = Date.now();
  const random = Math.floor(Math.random() * 10000);
  const ext = path.extname(originalname);
  const name = path.basename(originalname, ext);
  return `${name}-${timestamp}-${random}${ext}`;
};

export const deleteFile = async (filePath: string): Promise<void> => {
  try {
    await fs.unlink(filePath);
  } catch (error) {
    console.error('Error deleting file:', error);
  }
};

export const cropImage = async (
  inputPath: string,
  outputPath: string,
  x: number,
  y: number,
  width: number,
  height: number
): Promise<void> => {
  await sharp(inputPath)
    .extract({ left: x, top: y, width, height })
    .toFile(outputPath);
};

export const createThumbnail = async (inputPath: string, outputPath: string): Promise<void> => {
  await sharp(inputPath)
    .resize(config.image.thumbnailWidth, config.image.thumbnailHeight, {
      fit: 'cover',
      position: 'center'
    })
    .toFile(outputPath);
};

export const optimizeImage = async (inputPath: string, outputPath: string): Promise<void> => {
  await sharp(inputPath)
    .resize(config.image.maxWidth, config.image.maxHeight, {
      fit: 'inside',
      withoutEnlargement: true
    })
    .jpeg({ quality: 80 })
    .toFile(outputPath);
};

export const getFileSize = async (filePath: string): Promise<number> => {
  const stats = await fs.stat(filePath);
  return stats.size;
};
```

---

## Database Models (Prisma)

### Step 1: Create `prisma/schema.prisma`

```prisma
// prisma/schema.prisma

generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "mysql"
  url      = env("DATABASE_URL")
}

model User {
  id            String          @id @default(cuid())
  email         String          @unique
  password      String
  firstName     String
  lastName      String
  phone         String?
  avatar        String?
  avatarThumbnail String?
  status        String          @default("active") // active, inactive, suspended
  lastLogin     DateTime?
  createdAt     DateTime        @default(now())
  updatedAt     DateTime        @updatedAt
  
  profile       UserProfile?
  images        UserImage[]
  refreshTokens RefreshToken[]
  auditLogs     AuditLog[]

  @@index([email])
  @@index([status])
}

model UserProfile {
  id            String          @id @default(cuid())
  userId        String          @unique
  bio           String?
  dateOfBirth   DateTime?
  gender        String?
  address       String?
  city          String?
  country       String?
  zipCode       String?
  createdAt     DateTime        @default(now())
  updatedAt     DateTime        @updatedAt
  
  user          User            @relation(fields: [userId], references: [id], onDelete: Cascade)
}

model UserImage {
  id            String          @id @default(cuid())
  userId        String
  filename      String
  originalName  String
  mimetype      String
  size          Int
  uploadedAt    DateTime        @default(now())
  
  user          User            @relation(fields: [userId], references: [id], onDelete: Cascade)

  @@index([userId])
}

model RefreshToken {
  id            String          @id @default(cuid())
  userId        String
  token         String          @unique
  expiresAt     DateTime
  revokedAt     DateTime?
  createdAt     DateTime        @default(now())
  
  user          User            @relation(fields: [userId], references: [id], onDelete: Cascade)

  @@index([userId])
  @@index([token])
}

model AuditLog {
  id            String          @id @default(cuid())
  userId        String?
  action        String
  resource      String
  details       String?
  ipAddress     String?
  userAgent     String?
  createdAt     DateTime        @default(now())
  
  user          User?           @relation(fields: [userId], references: [id], onDelete: SetNull)

  @@index([userId])
  @@index([action])
}
```

### Step 2: Initialize Prisma

```bash
# Generate Prisma client
npx prisma generate

# Create migrations
npx prisma migrate dev --name init

# Open Prisma Studio (optional)
npx prisma studio
```

### Step 3: Create `prisma/seed.ts` (Sample Data)

```typescript
import { PrismaClient } from '@prisma/client';
import { hashPassword } from '../src/utils/password';

const prisma = new PrismaClient();

async function main() {
  // Clear existing data
  await prisma.auditLog.deleteMany();
  await prisma.refreshToken.deleteMany();
  await prisma.userImage.deleteMany();
  await prisma.userProfile.deleteMany();
  await prisma.user.deleteMany();

  // Create sample users
  const hashedPassword = await hashPassword('Test@1234');

  const user1 = await prisma.user.create({
    data: {
      email: 'john@example.com',
      password: hashedPassword,
      firstName: 'John',
      lastName: 'Doe',
      phone: '+1234567890',
      status: 'active',
      profile: {
        create: {
          bio: 'Software Developer',
          gender: 'Male',
          city: 'New York',
          country: 'USA'
        }
      }
    }
  });

  const user2 = await prisma.user.create({
    data: {
      email: 'jane@example.com',
      password: hashedPassword,
      firstName: 'Jane',
      lastName: 'Smith',
      phone: '+0987654321',
      status: 'active',
      profile: {
        create: {
          bio: 'Product Manager',
          gender: 'Female',
          city: 'San Francisco',
          country: 'USA'
        }
      }
    }
  });

  console.log('Sample data created:', { user1, user2 });
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
```

---

## Middleware Implementation

### Step 1: Create `src/middleware/auth.ts`

```typescript
import { Response, NextFunction } from 'express';
import { verifyToken } from '../utils/jwt';
import { errorResponse } from '../utils/response';
import { CustomRequest } from '../types';

export const authenticate = (req: CustomRequest, res: Response, next: NextFunction) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];

    if (!token) {
      return res.status(401).json(errorResponse(401, 'Unauthorized', 'No token provided'));
    }

    const decoded = verifyToken(token);
    req.userId = decoded.userId;
    req.email = decoded.email;
    next();
  } catch (error: any) {
    return res.status(401).json(
      errorResponse(401, 'Unauthorized', error.message || 'Invalid token')
    );
  }
};

export const errorHandler = (
  error: any,
  req: CustomRequest,
  res: Response,
  next: NextFunction
) => {
  console.error('Error:', error);
  const statusCode = error.statusCode || 500;
  const message = error.message || 'Internal Server Error';
  
  res.status(statusCode).json(errorResponse(statusCode, message));
};
```

### Step 2: Create `src/middleware/validation.ts`

```typescript
import { Request, Response, NextFunction } from 'express';
import { ObjectSchema } from 'joi';
import { errorResponse } from '../utils/response';

export const validateRequest = (schema: ObjectSchema) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const { error, value } = schema.validate(req.body, {
      abortEarly: false
    });

    if (error) {
      const errors = error.details.map(detail => ({
        field: detail.path.join('.'),
        message: detail.message
      }));
      return res.status(400).json(
        errorResponse(400, 'Validation Error', JSON.stringify(errors))
      );
    }

    req.body = value;
    next();
  };
};
```

---

## Validators Implementation

### Step 1: Create `src/validators/index.ts`

```typescript
import Joi from 'joi';

export const registerSchema = Joi.object({
  email: Joi.string().email().required().messages({
    'string.email': 'Please provide a valid email address',
    'any.required': 'Email is required'
  }),
  password: Joi.string()
    .min(8)
    .pattern(/[A-Z]/)
    .pattern(/[a-z]/)
    .pattern(/[0-9]/)
    .required()
    .messages({
      'string.min': 'Password must be at least 8 characters',
      'string.pattern.base': 'Password must contain uppercase, lowercase, and numbers',
      'any.required': 'Password is required'
    }),
  firstName: Joi.string().min(2).required(),
  lastName: Joi.string().min(2).required()
});

export const loginSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().required()
});

export const updateUserSchema = Joi.object({
  firstName: Joi.string().min(2),
  lastName: Joi.string().min(2),
  phone: Joi.string()
});

export const imageCropSchema = Joi.object({
  imageId: Joi.string().required(),
  x: Joi.number().integer().min(0).required(),
  y: Joi.number().integer().min(0).required(),
  width: Joi.number().integer().min(1).required(),
  height: Joi.number().integer().min(1).required()
});

export const paginationSchema = Joi.object({
  page: Joi.number().integer().min(1).default(1),
  limit: Joi.number().integer().min(1).max(100).default(10),
  search: Joi.string(),
  sortBy: Joi.string().default('createdAt'),
  sortOrder: Joi.string().valid('asc', 'desc').default('desc')
});
```

---

## Event System

### Step 1: Create `src/events/index.ts`

```typescript
import { EventEmitter } from 'events';

export interface IEventService {
  emitUserRegistered(data: any): void;
  emitUserLogin(data: any): void;
  emitUserLogout(data: any): void;
  emitUserDeleted(data: any): void;
  emitImageUploaded(data: any): void;
}

class EventService extends EventEmitter implements IEventService {
  constructor() {
    super();
    this.setupListeners();
  }

  private setupListeners() {
    this.on('user:registered', this.onUserRegistered.bind(this));
    this.on('user:login', this.onUserLogin.bind(this));
    this.on('user:logout', this.onUserLogout.bind(this));
    this.on('user:deleted', this.onUserDeleted.bind(this));
    this.on('image:uploaded', this.onImageUploaded.bind(this));
  }

  emitUserRegistered(data: any) {
    this.emit('user:registered', data);
  }

  emitUserLogin(data: any) {
    this.emit('user:login', data);
  }

  emitUserLogout(data: any) {
    this.emit('user:logout', data);
  }

  emitUserDeleted(data: any) {
    this.emit('user:deleted', data);
  }

  emitImageUploaded(data: any) {
    this.emit('image:uploaded', data);
  }

  private onUserRegistered(data: any) {
    console.log('🔔 User registered event:', data.email);
    // Add your logic here (e.g., send welcome email)
  }

  private onUserLogin(data: any) {
    console.log('🔔 User login event:', data.email);
    // Add your logic here (e.g., track login activity)
  }

  private onUserLogout(data: any) {
    console.log('🔔 User logout event:', data.userId);
    // Add your logic here
  }

  private onUserDeleted(data: any) {
    console.log('🔔 User deleted event:', data.userId);
    // Add your logic here
  }

  private onImageUploaded(data: any) {
    console.log('🔔 Image uploaded event:', data.filename);
    // Add your logic here
  }
}

export const eventService = new EventService();
```

---

## Services Implementation

### Step 1: Create `src/services/authService.ts`

```typescript
import { PrismaClient } from '@prisma/client';
import { hashPassword, comparePassword } from '../utils/password';
import { generateToken, generateRefreshToken, verifyRefreshToken } from '../utils/jwt';
import { eventService } from '../events';
import { RegisterRequest, LoginRequest, AuthResponse } from '../types';

const prisma = new PrismaClient();

export class AuthService {
  async register(data: RegisterRequest): Promise<AuthResponse> {
    const existingUser = await prisma.user.findUnique({
      where: { email: data.email }
    });

    if (existingUser) {
      throw new Error('User already exists');
    }

    const hashedPassword = await hashPassword(data.password);

    const user = await prisma.user.create({
      data: {
        email: data.email,
        password: hashedPassword,
        firstName: data.firstName,
        lastName: data.lastName,
        profile: {
          create: {}
        }
      },
      include: { profile: true }
    });

    const token = generateToken(user.id, user.email);
    const refreshToken = generateRefreshToken(user.id);

    await prisma.refreshToken.create({
      data: {
        userId: user.id,
        token: refreshToken,
        expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)
      }
    });

    eventService.emitUserRegistered({ userId: user.id, email: user.email });

    return {
      token,
      refreshToken,
      user: {
        id: user.id,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName
      }
    };
  }

  async login(data: LoginRequest, ipAddress?: string): Promise<AuthResponse> {
    const user = await prisma.user.findUnique({
      where: { email: data.email }
    });

    if (!user || !(await comparePassword(data.password, user.password))) {
      throw new Error('Invalid credentials');
    }

    await prisma.user.update({
      where: { id: user.id },
      data: { lastLogin: new Date() }
    });

    const token = generateToken(user.id, user.email);
    const refreshToken = generateRefreshToken(user.id);

    await prisma.refreshToken.create({
      data: {
        userId: user.id,
        token: refreshToken,
        expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)
      }
    });

    eventService.emitUserLogin({ userId: user.id, email: user.email, ipAddress });

    return {
      token,
      refreshToken,
      user: {
        id: user.id,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName
      }
    };
  }

  async logout(userId: string): Promise<void> {
    await prisma.refreshToken.updateMany({
      where: { userId },
      data: { revokedAt: new Date() }
    });

    eventService.emitUserLogout({ userId });
  }

  async refreshAccessToken(refreshToken: string): Promise<{ token: string }> {
    const decoded = verifyRefreshToken(refreshToken);
    const user = await prisma.user.findUnique({
      where: { id: decoded.userId }
    });

    if (!user) {
      throw new Error('User not found');
    }

    const token = generateToken(user.id, user.email);
    return { token };
  }
}

export const authService = new AuthService();
```

### Step 2: Create `src/services/userService.ts`

```typescript
import { PrismaClient } from '@prisma/client';
import { UpdateUserRequest, PaginationQuery } from '../types';

const prisma = new PrismaClient();

export class UserService {
  async getUserById(userId: string) {
    return prisma.user.findUnique({
      where: { id: userId },
      include: { profile: true, images: true }
    });
  }

  async getAllUsers(pagination: PaginationQuery) {
    const skip = (pagination.page - 1) * pagination.limit;

    const where: any = {};
    if (pagination.search) {
      where.OR = [
        { firstName: { contains: pagination.search } },
        { lastName: { contains: pagination.search } },
        { email: { contains: pagination.search } }
      ];
    }

    const [users, total] = await Promise.all([
      prisma.user.findMany({
        where,
        skip,
        take: pagination.limit,
        select: {
          id: true,
          email: true,
          firstName: true,
          lastName: true,
          avatar: true,
          status: true,
          createdAt: true
        }
      }),
      prisma.user.count({ where })
    ]);

    return {
      users,
      pagination: {
        page: pagination.page,
        limit: pagination.limit,
        total,
        pages: Math.ceil(total / pagination.limit)
      }
    };
  }

  async updateUser(userId: string, data: UpdateUserRequest) {
    return prisma.user.update({
      where: { id: userId },
      data: {
        firstName: data.firstName,
        lastName: data.lastName,
        phone: data.phone
      }
    });
  }

  async deleteUser(userId: string) {
    return prisma.user.delete({
      where: { id: userId }
    });
  }

  async addUserImage(userId: string, filename: string, originalName: string, mimetype: string, size: number) {
    return prisma.userImage.create({
      data: {
        userId,
        filename,
        originalName,
        mimetype,
        size
      }
    });
  }

  async getUserImages(userId: string) {
    return prisma.userImage.findMany({
      where: { userId }
    });
  }

  async deleteUserImage(imageId: string) {
    return prisma.userImage.delete({
      where: { id: imageId }
    });
  }
}

export const userService = new UserService();
```

---

## Controllers Implementation

### Step 1: Create `src/controllers/authController.ts`

```typescript
import { Response } from 'express';
import { authService } from '../services/authService';
import { successResponse, errorResponse } from '../utils/response';
import { CustomRequest, RegisterRequest } from '../types';

export class AuthController {
  async register(req: CustomRequest, res: Response) {
    try {
      const { email, password, firstName, lastName } = req.body;
      const data: RegisterRequest = { email, password, firstName, lastName };

      if (req.file) {
        data.avatar = req.file;
      }

      const result = await authService.register(data);
      return res.status(201).json(successResponse(201, 'User registered successfully', result));
    } catch (error: any) {
      return res.status(400).json(errorResponse(400, 'Registration failed', error.message));
    }
  }

  async login(req: CustomRequest, res: Response) {
    try {
      const { email, password } = req.body;
      const ipAddress = req.ip;
      const result = await authService.login({ email, password }, ipAddress);
      return res.status(200).json(successResponse(200, 'Login successful', result));
    } catch (error: any) {
      return res.status(401).json(errorResponse(401, 'Login failed', error.message));
    }
  }

  async logout(req: CustomRequest, res: Response) {
    try {
      const userId = req.userId as string;
      await authService.logout(userId);
      return res.status(200).json(successResponse(200, 'Logout successful'));
    } catch (error: any) {
      return res.status(500).json(errorResponse(500, 'Logout failed', error.message));
    }
  }

  async refreshToken(req: CustomRequest, res: Response) {
    try {
      const { refreshToken } = req.body;
      if (!refreshToken) {
        return res.status(400).json(errorResponse(400, 'Refresh token is required'));
      }
      const result = await authService.refreshAccessToken(refreshToken);
      return res.status(200).json(successResponse(200, 'Token refreshed', result));
    } catch (error: any) {
      return res.status(401).json(errorResponse(401, 'Token refresh failed', error.message));
    }
  }
}

export const authController = new AuthController();
```

### Step 2: Create `src/controllers/userController.ts`

```typescript
import { Response } from 'express';
import { userService } from '../services/userService';
import { successResponse, errorResponse } from '../utils/response';
import { CustomRequest } from '../types';

export class UserController {
  async getMe(req: CustomRequest, res: Response) {
    try {
      const userId = req.userId as string;
      const user = await userService.getUserById(userId);
      return res.status(200).json(successResponse(200, 'User retrieved', user));
    } catch (error: any) {
      return res.status(500).json(errorResponse(500, 'Error retrieving user', error.message));
    }
  }

  async getAll(req: CustomRequest, res: Response) {
    try {
      const pagination = {
        page: parseInt(req.query.page as string) || 1,
        limit: parseInt(req.query.limit as string) || 10,
        search: req.query.search as string
      };
      const result = await userService.getAllUsers(pagination);
      return res.status(200).json(successResponse(200, 'Users retrieved', result));
    } catch (error: any) {
      return res.status(500).json(errorResponse(500, 'Error retrieving users', error.message));
    }
  }

  async getById(req: CustomRequest, res: Response) {
    try {
      const { id } = req.params;
      const user = await userService.getUserById(id);
      if (!user) {
        return res.status(404).json(errorResponse(404, 'User not found'));
      }
      return res.status(200).json(successResponse(200, 'User retrieved', user));
    } catch (error: any) {
      return res.status(500).json(errorResponse(500, 'Error retrieving user', error.message));
    }
  }

  async update(req: CustomRequest, res: Response) {
    try {
      const userId = req.userId as string;
      const updated = await userService.updateUser(userId, req.body);
      return res.status(200).json(successResponse(200, 'User updated', updated));
    } catch (error: any) {
      return res.status(400).json(errorResponse(400, 'Error updating user', error.message));
    }
  }

  async delete(req: CustomRequest, res: Response) {
    try {
      const userId = req.userId as string;
      await userService.deleteUser(userId);
      return res.status(200).json(successResponse(200, 'User deleted'));
    } catch (error: any) {
      return res.status(500).json(errorResponse(500, 'Error deleting user', error.message));
    }
  }

  async uploadImage(req: CustomRequest, res: Response) {
    try {
      if (!req.file) {
        return res.status(400).json(errorResponse(400, 'No image provided'));
      }
      const userId = req.userId as string;
      const image = await userService.addUserImage(
        userId,
        req.file.filename,
        req.file.originalname,
        req.file.mimetype,
        req.file.size
      );
      return res.status(201).json(successResponse(201, 'Image uploaded', image));
    } catch (error: any) {
      return res.status(400).json(errorResponse(400, 'Error uploading image', error.message));
    }
  }
}

export const userController = new UserController();
```

---

## Routes Implementation

### Step 1: Create `src/routes/authRoutes.ts`

```typescript
import { Router } from 'express';
import multer from 'multer';
import { authController } from '../controllers/authController';
import { validateRequest } from '../middleware/validation';
import { registerSchema, loginSchema } from '../validators';
import { authenticate } from '../middleware/auth';
import { config } from '../config';

const router = Router();
const upload = multer({
  dest: config.upload.uploadDir,
  fileFilter: (req, file, cb) => {
    if (config.upload.allowedFileTypes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Invalid file type'));
    }
  },
  limits: { fileSize: config.upload.maxFileSize }
});

router.post('/register', upload.single('avatar'), validateRequest(registerSchema), authController.register.bind(authController));
router.post('/login', validateRequest(loginSchema), authController.login.bind(authController));
router.post('/logout', authenticate, authController.logout.bind(authController));
router.post('/refresh-token', authController.refreshToken.bind(authController));

export default router;
```

### Step 2: Create `src/routes/userRoutes.ts`

```typescript
import { Router } from 'express';
import { userController } from '../controllers/userController';
import { authenticate } from '../middleware/auth';

const router = Router();

router.use(authenticate);

router.get('/me', userController.getMe.bind(userController));
router.get('/', userController.getAll.bind(userController));
router.get('/:id', userController.getById.bind(userController));
router.put('/:id', userController.update.bind(userController));
router.delete('/:id', userController.delete.bind(userController));
router.post('/images/upload', userController.uploadImage.bind(userController));
router.get('/images', userController.getAll.bind(userController));

export default router;
```

---

## Main Application Entry

### Step 1: Create `src/index.ts`

```typescript
import express from 'express';
import cors from 'cors';
import { config } from './config';
import { ensureUploadDir } from './utils/fileHandler';
import { errorHandler } from './middleware/auth';
import authRoutes from './routes/authRoutes';
import userRoutes from './routes/userRoutes';

const app = express();

// Middleware
app.use(cors({
  origin: config.cors.origin,
  credentials: true
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Static files
app.use('/uploads', express.static(config.upload.uploadDir));

// Initialize upload directory
ensureUploadDir().catch(console.error);

// Routes
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'OK', timestamp: new Date() });
});

app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);

// Error handling
app.use(errorHandler);

// Start server
const PORT = config.port;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log(`📚 API Documentation: http://localhost:${PORT}/api-docs`);
});

export default app;
```

---

## Testing & Deployment

### Step 1: Build for Production

```bash
# Build TypeScript
npm run build

# Start production server
npm start
```

### Step 2: Test with Postman

1. Import the `postman-collection.json`
2. Set environment variables (base_url, token, etc.)
3. Test each endpoint

### Step 3: Docker Deployment (Optional)

```dockerfile
# Create Dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci --only=production

COPY dist ./dist

EXPOSE 3000

CMD ["npm", "start"]
```

### Step 4: Environment Setup for Production

```bash
# Update .env for production
PORT=3000
NODE_ENV=production
DATABASE_URL=mysql://prod_user:secure_password@db.example.com:3306/prod_db
JWT_SECRET=your_production_secret_key_must_be_very_secure
JWT_REFRESH_SECRET=your_production_refresh_secret_key_must_be_very_secure
CORS_ORIGIN=https://yourdomain.com,https://app.yourdomain.com
```

---

## Common Issues & Solutions

### Issue: "ENOENT: no such file or directory, open 'uploads'"
**Solution**: Ensure upload directory exists
```bash
mkdir uploads
npm run dev
```

### Issue: "ECONNREFUSED 127.0.0.1:3306"
**Solution**: Verify MySQL is running
```bash
# Windows
net start MySQL80

# Linux
sudo systemctl start mysql
```

### Issue: "Prisma client not generated"
**Solution**: Generate Prisma client
```bash
npm run prisma:generate
```

### Issue: "jwt malformed"
**Solution**: Ensure token format is correct
```
Authorization: Bearer <your_token_here>
```

---

## Next Steps

1. ✅ Complete all implementation steps
2. ✅ Test all endpoints with Postman
3. ✅ Deploy to development server
4. ✅ Monitor logs and performance
5. ✅ Scale horizontally if needed

---

## Documentation References

- [README.md](./README.md) - Project overview
- [API_DOCUMENTATION.md](./API_DOCUMENTATION.md) - Complete API reference
- [ARCHITECTURE.md](./ARCHITECTURE.md) - System design
- [QUICKSTART.md](./QUICKSTART.md) - Quick setup guide

---

**Happy coding! 🎉**
