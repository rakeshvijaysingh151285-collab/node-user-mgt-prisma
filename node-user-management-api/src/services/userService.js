const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

/**
 * User Service
 */
class UserService {
  async getUserById(userId) {
    return prisma.user.findUnique({
      where: { id: userId },
      include: { profile: true, images: true }
    });
  }

  async getAllUsers(pagination) {
    const skip = (pagination.page - 1) * pagination.limit;

    const where = {};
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

  async updateUser(userId, data) {
    return prisma.user.update({
      where: { id: userId },
      data: {
        firstName: data.firstName,
        lastName: data.lastName,
        phone: data.phone
      }
    });
  }

  async deleteUser(userId) {
    return prisma.user.delete({
      where: { id: userId }
    });
  }

  async addUserImage(userId, filename, originalName, mimetype, size) {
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

  async getUserImages(userId) {
    return prisma.userImage.findMany({
      where: { userId }
    });
  }

  async deleteUserImage(imageId) {
    return prisma.userImage.delete({
      where: { id: imageId }
    });
  }
}

const userService = new UserService();

module.exports = {
  UserService,
  userService
};
