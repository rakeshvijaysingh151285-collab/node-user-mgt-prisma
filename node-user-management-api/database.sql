-- User Management Database Schema

-- Create database
CREATE DATABASE IF NOT EXISTS user_management_db;
USE user_management_db;

-- Create users table
CREATE TABLE IF NOT EXISTS `User` (
  `id` VARCHAR(191) NOT NULL,
  `email` VARCHAR(191) NOT NULL,
  `password` VARCHAR(191) NOT NULL,
  `firstName` VARCHAR(191),
  `lastName` VARCHAR(191),
  `phone` VARCHAR(191),
  `avatar` VARCHAR(191),
  `avatarThumbnail` VARCHAR(191),
  `status` VARCHAR(191) NOT NULL DEFAULT 'active',
  `lastLogin` DATETIME,
  `createdAt` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updatedAt` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  
  PRIMARY KEY (`id`),
  UNIQUE KEY `email` (`email`),
  KEY `idx_status` (`status`),
  KEY `idx_email` (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Create user_profiles table
CREATE TABLE IF NOT EXISTS `UserProfile` (
  `id` VARCHAR(191) NOT NULL,
  `userId` VARCHAR(191) NOT NULL,
  `bio` LONGTEXT,
  `dateOfBirth` DATETIME,
  `gender` VARCHAR(191),
  `address` VARCHAR(191),
  `city` VARCHAR(191),
  `country` VARCHAR(191),
  `zipCode` VARCHAR(191),
  `createdAt` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updatedAt` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  
  PRIMARY KEY (`id`),
  UNIQUE KEY `userId` (`userId`),
  CONSTRAINT `UserProfile_ibfk_1` FOREIGN KEY (`userId`) REFERENCES `User` (`id`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Create user_images table
CREATE TABLE IF NOT EXISTS `UserImage` (
  `id` VARCHAR(191) NOT NULL,
  `userId` VARCHAR(191) NOT NULL,
  `filename` VARCHAR(191) NOT NULL,
  `originalName` VARCHAR(191) NOT NULL,
  `mimetype` VARCHAR(191) NOT NULL,
  `size` INT NOT NULL,
  `uploadedAt` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  
  PRIMARY KEY (`id`),
  KEY `idx_userId` (`userId`),
  CONSTRAINT `UserImage_ibfk_1` FOREIGN KEY (`userId`) REFERENCES `User` (`id`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Create refresh_tokens table
CREATE TABLE IF NOT EXISTS `RefreshToken` (
  `id` VARCHAR(191) NOT NULL,
  `userId` VARCHAR(191) NOT NULL,
  `token` VARCHAR(500) NOT NULL,
  `expiresAt` DATETIME NOT NULL,
  `createdAt` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `revokedAt` DATETIME,
  
  PRIMARY KEY (`id`),
  UNIQUE KEY `token` (`token`),
  KEY `idx_userId` (`userId`),
  KEY `idx_token` (`token`),
  CONSTRAINT `RefreshToken_ibfk_1` FOREIGN KEY (`userId`) REFERENCES `User` (`id`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Create audit_logs table
CREATE TABLE IF NOT EXISTS `AuditLog` (
  `id` VARCHAR(191) NOT NULL,
  `userId` VARCHAR(191),
  `action` VARCHAR(191) NOT NULL,
  `resource` VARCHAR(191) NOT NULL,
  `details` LONGTEXT,
  `ipAddress` VARCHAR(191),
  `userAgent` VARCHAR(191),
  `createdAt` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  
  PRIMARY KEY (`id`),
  KEY `idx_userId` (`userId`),
  KEY `idx_action` (`action`),
  KEY `idx_createdAt` (`createdAt`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Create indexes
CREATE INDEX `idx_user_email` ON `User`(`email`);
CREATE INDEX `idx_user_status` ON `User`(`status`);
CREATE INDEX `idx_user_created` ON `User`(`createdAt`);

-- Insert sample data (optional)
-- Note: Passwords are bcrypt hashed. Replace with actual hashed passwords
-- Use bcryptjs to hash: password123 = $2a$10$YJvUmx8.3x3Z5Z3Z5Z3Z5Z3Z5Z3Z5Z3Z5Z3Z5Z3Z5Z3Z5Z3Z

INSERT INTO `User` (`id`, `email`, `password`, `firstName`, `lastName`, `phone`, `status`, `createdAt`, `updatedAt`) VALUES
('user-001', 'john@example.com', '$2a$10$YJvUmx8.3x3Z5Z3Z5Z3Z5Z3Z5Z3Z5Z3Z5Z3Z5Z3Z5Z3Z5Z3Z', 'John', 'Doe', '+1234567890', 'active', NOW(), NOW()),
('user-002', 'jane@example.com', '$2a$10$YJvUmx8.3x3Z5Z3Z5Z3Z5Z3Z5Z3Z5Z3Z5Z3Z5Z3Z5Z3Z5Z3Z', 'Jane', 'Smith', '+9876543210', 'active', NOW(), NOW());

INSERT INTO `UserProfile` (`id`, `userId`, `bio`, `city`, `country`, `createdAt`, `updatedAt`) VALUES
('profile-001', 'user-001', 'Software Developer', 'New York', 'USA', NOW(), NOW()),
('profile-002', 'user-002', 'Product Manager', 'San Francisco', 'USA', NOW(), NOW());
