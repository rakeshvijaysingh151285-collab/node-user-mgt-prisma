import fs from 'fs';
import path from 'path';
import sharp from 'sharp';
import { config } from '../config';

export const ensureUploadDir = (): void => {
  if (!fs.existsSync(config.upload.uploadDir)) {
    fs.mkdirSync(config.upload.uploadDir, { recursive: true });
  }
};

export const generateFilename = (originalName: string): string => {
  const timestamp = Date.now();
  const random = Math.random().toString(36).substring(2, 15);
  const ext = path.extname(originalName);
  return `${timestamp}-${random}${ext}`;
};

export const deleteFile = (filename: string): void => {
  const filepath = path.join(config.upload.uploadDir, filename);
  if (fs.existsSync(filepath)) {
    fs.unlinkSync(filepath);
  }
};

export const cropImage = async (
  filename: string,
  top: number,
  left: number,
  width: number,
  height: number
): Promise<string> => {
  const inputPath = path.join(config.upload.uploadDir, filename);
  const croppedFilename = `cropped-${Date.now()}-${filename}`;
  const outputPath = path.join(config.upload.uploadDir, croppedFilename);

  await sharp(inputPath)
    .extract({
      left,
      top,
      width,
      height,
    })
    .resize(config.image.maxWidth, config.image.maxHeight, {
      fit: 'inside',
      withoutEnlargement: true,
    })
    .jpeg({ quality: config.image.quality })
    .toFile(outputPath);

  return croppedFilename;
};

export const createThumbnail = async (filename: string): Promise<string> => {
  const inputPath = path.join(config.upload.uploadDir, filename);
  const thumbnailFilename = `thumb-${filename}`;
  const outputPath = path.join(config.upload.uploadDir, thumbnailFilename);

  await sharp(inputPath)
    .resize(config.image.thumbnailWidth, config.image.thumbnailHeight, {
      fit: 'cover',
    })
    .jpeg({ quality: config.image.quality })
    .toFile(outputPath);

  return thumbnailFilename;
};

export const optimizeImage = async (filename: string): Promise<void> => {
  const filepath = path.join(config.upload.uploadDir, filename);

  await sharp(filepath)
    .resize(config.image.maxWidth, config.image.maxHeight, {
      fit: 'inside',
      withoutEnlargement: true,
    })
    .jpeg({ quality: config.image.quality })
    .toFile(filepath);
};

export const getFileSize = (filename: string): number => {
  const filepath = path.join(config.upload.uploadDir, filename);
  if (fs.existsSync(filepath)) {
    return fs.statSync(filepath).size;
  }
  return 0;
};
