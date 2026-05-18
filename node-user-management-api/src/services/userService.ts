import { PrismaClient } from '@prisma/client';
import { UpdateUserRequest, PaginationQuery } from '../types';
import { eventService } from '../events';
import { deleteFile } from '../utils/fileHandler';

const prisma = new PrismaClient();

export class UserService {
  async getUserById(userId: string) {
    const user = await prisma.user.findUnique({
      where: { id: userId },
      include: {
        userProfile: true,
        userImages: true,
      },
    });

    if (!user) {
      throw new Error('User not found');
    }

    return this.formatUser(user);
  }

  async getAllUsers(pagination: PaginationQuery) {
    const {
      page = 1,
      limit = 10,
      search = '',
      sortBy = 'createdAt',
      order = 'desc',
    } = pagination;

    const skip = (page - 1) * limit;

    const where: any = {
      status: 'active',
    };

    if (search) {
      where.OR = [
        { firstName: { contains: search } },
        { lastName: { contains: search } },
        { email: { contains: search } },
      ];
    }

    const [users, total] = await Promise.all([
      prisma.user.findMany({
        where,
        include: {
          userProfile: true,
          userImages: {
            take: 1,
            orderBy: { uploadedAt: 'desc' },
          },
        },
        orderBy: { [sortBy]: order },
        skip,
        take: limit,
      }),
      prisma.user.count({ where }),
    ]);

    return {
      data: users.map((user) => this.formatUser(user)),
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
    };
  }

  async updateUser(userId: string, data: UpdateUserRequest) {
    const user = await prisma.user.update({
      where: { id: userId },
      data: {
        firstName: data.firstName,
        lastName: data.lastName,
        phone: data.phone,
        userProfile: {
          update: {
            bio: data.bio,
            gender: data.gender,
            city: data.city,
            country: data.country,
            zipCode: data.zipCode,
          },
        },
      },
      include: {
        userProfile: true,
        userImages: true,
      },
    });

    return this.formatUser(user);
  }

  async updateUserAvatar(userId: string, avatar: string, avatarThumbnail: string) {
    // Get old avatar to delete
    const user = await prisma.user.findUnique({ where: { id: userId } });

    if (user?.avatar) {
      deleteFile(user.avatar);
    }
    if (user?.avatarThumbnail) {
      deleteFile(user.avatarThumbnail);
    }

    // Update with new avatar
    const updatedUser = await prisma.user.update({
      where: { id: userId },
      data: {
        avatar,
        avatarThumbnail,
      },
      include: {
        userProfile: true,
        userImages: true,
      },
    });

    return this.formatUser(updatedUser);
  }

  async deleteUser(userId: string) {
    const user = await prisma.user.findUnique({
      where: { id: userId },
    });

    if (!user) {
      throw new Error('User not found');
    }

    // Delete user and related data (cascade)
    await prisma.user.delete({
      where: { id: userId },
    });

    // Delete avatar files
    if (user.avatar) {
      deleteFile(user.avatar);
    }
    if (user.avatarThumbnail) {
      deleteFile(user.avatarThumbnail);
    }

    // Emit event
    eventService.emitUserDeleted({
      userId: user.id,
      email: user.email,
      timestamp: new Date(),
    });
  }

  async addUserImage(userId: string, filename: string, originalName: string, mimetype: string, size: number) {
    const image = await prisma.userImage.create({
      data: {
        userId,
        filename,
        originalName,
        mimetype,
        size,
      },
    });

    eventService.emitImageUploaded({
      userId,
      imageId: image.id,
      filename,
      timestamp: new Date(),
    });

    return image;
  }

  async getUserImages(userId: string) {
    return prisma.userImage.findMany({
      where: { userId },
      orderBy: { uploadedAt: 'desc' },
    });
  }

  async deleteUserImage(imageId: string) {
    const image = await prisma.userImage.findUnique({
      where: { id: imageId },
    });

    if (!image) {
      throw new Error('Image not found');
    }

    deleteFile(image.filename);

    return prisma.userImage.delete({
      where: { id: imageId },
    });
  }

  private formatUser(user: any) {
    const { password, ...userWithoutPassword } = user;
    return userWithoutPassword;
  }
}

export const userService = new UserService();
