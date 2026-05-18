const { PrismaClient } = require('@prisma/client');
const { hashPassword } = require('../src/utils/password');

const prisma = new PrismaClient();

async function main() {
  try {
    // Clear existing data
    await prisma.auditLog.deleteMany();
    await prisma.refreshToken.deleteMany();
    await prisma.userImage.deleteMany();
    await prisma.userProfile.deleteMany();
    await prisma.user.deleteMany();

    console.log('✓ Cleared existing data');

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

    console.log('✓ Sample data created:');
    console.log('  - john@example.com (Password: Test@1234)');
    console.log('  - jane@example.com (Password: Test@1234)');
  } catch (error) {
    console.error('✗ Error seeding data:', error);
    throw error;
  }
}

main()
  .then(async () => {
    await prisma.$disconnect();
    console.log('✓ Database seeding completed');
  })
  .catch(async (e) => {
    console.error('✗ Error:', e);
    await prisma.$disconnect();
    process.exit(1);
  });
