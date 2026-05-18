import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // Create sample users
  const user1 = await prisma.user.upsert({
    where: { email: 'user1@example.com' },
    update: {},
    create: {
      email: 'user1@example.com',
      password: '$2a$10$YJvUmx8.3x3Z5Z3Z5Z3Z5Z3Z5Z3Z5Z3Z5Z3Z5Z3Z5Z3Z5Z3Z', // hashed 'password123'
      firstName: 'John',
      lastName: 'Doe',
      phone: '+1234567890',
      status: 'active',
      userProfile: {
        create: {
          bio: 'Software developer',
          gender: 'male',
          city: 'New York',
          country: 'USA',
        },
      },
    },
  });

  const user2 = await prisma.user.upsert({
    where: { email: 'user2@example.com' },
    update: {},
    create: {
      email: 'user2@example.com',
      password: '$2a$10$YJvUmx8.3x3Z5Z3Z5Z3Z5Z3Z5Z3Z5Z3Z5Z3Z5Z3Z5Z3Z5Z3Z',
      firstName: 'Jane',
      lastName: 'Smith',
      phone: '+1987654321',
      status: 'active',
      userProfile: {
        create: {
          bio: 'Product Manager',
          gender: 'female',
          city: 'San Francisco',
          country: 'USA',
        },
      },
    },
  });

  console.log('✅ Seed data created:');
  console.log({ user1, user2 });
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
