import { PrismaClient } from '@prisma/client';
import { hashPassword, comparePassword } from '../utils/password';
import { generateToken, generateRefreshToken } from '../utils/jwt';
import { eventService } from '../events';
import { RegisterRequest, LoginRequest, AuthResponse } from '../types';

const prisma = new PrismaClient();

export class AuthService {
  async register(data: RegisterRequest & { avatar?: string; avatarThumbnail?: string }): Promise<AuthResponse> {
    // Check if user already exists
    const existingUser = await prisma.user.findUnique({
      where: { email: data.email },
    });

    if (existingUser) {
      throw new Error('User with this email already exists');
    }

    // Hash password
    const hashedPassword = await hashPassword(data.password);

    // Create user
    const user = await prisma.user.create({
      data: {
        email: data.email,
        password: hashedPassword,
        firstName: data.firstName,
        lastName: data.lastName,
        phone: data.phone,
        avatar: data.avatar,
        avatarThumbnail: data.avatarThumbnail,
        userProfile: {
          create: {},
        },
      },
      include: {
        userProfile: true,
      },
    });

    // Generate tokens
    const token = generateToken(user.id, user.email);
    const refreshToken = generateRefreshToken(user.id);

    // Store refresh token
    await prisma.refreshToken.create({
      data: {
        userId: user.id,
        token: refreshToken,
        expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
      },
    });

    // Emit event
    eventService.emitUserRegistered({
      userId: user.id,
      email: user.email,
      timestamp: new Date(),
    });

    return {
      token,
      refreshToken,
      user: {
        id: user.id,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
      },
    };
  }

  async login(data: LoginRequest, ipAddress?: string): Promise<AuthResponse> {
    // Find user
    const user = await prisma.user.findUnique({
      where: { email: data.email },
    });

    if (!user) {
      throw new Error('Invalid email or password');
    }

    // Check password
    const isPasswordValid = await comparePassword(data.password, user.password);

    if (!isPasswordValid) {
      throw new Error('Invalid email or password');
    }

    // Update last login
    await prisma.user.update({
      where: { id: user.id },
      data: { lastLogin: new Date() },
    });

    // Generate tokens
    const token = generateToken(user.id, user.email);
    const refreshToken = generateRefreshToken(user.id);

    // Store refresh token
    await prisma.refreshToken.create({
      data: {
        userId: user.id,
        token: refreshToken,
        expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
      },
    });

    // Emit event
    eventService.emitUserLogin({
      userId: user.id,
      email: user.email,
      timestamp: new Date(),
      ipAddress,
    });

    return {
      token,
      refreshToken,
      user: {
        id: user.id,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
      },
    };
  }

  async logout(userId: string): Promise<void> {
    // Revoke all refresh tokens
    await prisma.refreshToken.updateMany({
      where: { userId },
      data: { revokedAt: new Date() },
    });

    // Emit event
    eventService.emitUserLogout({
      userId,
      timestamp: new Date(),
    });
  }

  async refreshAccessToken(refreshToken: string): Promise<string> {
    // Verify refresh token exists and not revoked
    const token = await prisma.refreshToken.findUnique({
      where: { token: refreshToken },
    });

    if (!token || token.revokedAt || token.expiresAt < new Date()) {
      throw new Error('Invalid or expired refresh token');
    }

    // Get user
    const user = await prisma.user.findUnique({
      where: { id: token.userId },
    });

    if (!user) {
      throw new Error('User not found');
    }

    // Generate new token
    return generateToken(user.id, user.email);
  }
}

export const authService = new AuthService();
