const sharp = require('sharp');
const fs = require('fs/promises');
const path = require('path');
const config = require('../config');

/**
 * Ensure upload directory exists
 */
const ensureUploadDir = async () => {
  try {
    await fs.mkdir(config.upload.uploadDir, { recursive: true });
  } catch (error) {
    console.error('Error creating upload directory:', error);
  }
};

/**
 * Generate unique filename
 */
const generateFilename = (originalname) => {
  const timestamp = Date.now();
  const random = Math.floor(Math.random() * 10000);
  const ext = path.extname(originalname);
  const name = path.basename(originalname, ext);
  return `${name}-${timestamp}-${random}${ext}`;
};

/**
 * Delete file
 */
const deleteFile = async (filePath) => {
  try {
    await fs.unlink(filePath);
  } catch (error) {
    console.error('Error deleting file:', error);
  }
};

/**
 * Crop image
 */
const cropImage = async (inputPath, outputPath, x, y, width, height) => {
  await sharp(inputPath)
    .extract({ left: x, top: y, width, height })
    .toFile(outputPath);
};

/**
 * Create thumbnail
 */
const createThumbnail = async (inputPath, outputPath) => {
  await sharp(inputPath)
    .resize(config.image.thumbnailWidth, config.image.thumbnailHeight, {
      fit: 'cover',
      position: 'center'
    })
    .toFile(outputPath);
};

/**
 * Optimize image
 */
const optimizeImage = async (inputPath, outputPath) => {
  await sharp(inputPath)
    .resize(config.image.maxWidth, config.image.maxHeight, {
      fit: 'inside',
      withoutEnlargement: true
    })
    .jpeg({ quality: 80 })
    .toFile(outputPath);
};

/**
 * Get file size
 */
const getFileSize = async (filePath) => {
  const stats = await fs.stat(filePath);
  return stats.size;
};

module.exports = {
  ensureUploadDir,
  generateFilename,
  deleteFile,
  cropImage,
  createThumbnail,
  optimizeImage,
  getFileSize
};
