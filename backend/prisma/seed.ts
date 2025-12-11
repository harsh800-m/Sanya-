import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database...');

  // Create default admin user
  const hashedPassword = await bcrypt.hash('admin123', 10);
  
  const admin = await prisma.user.upsert({
    where: { email: 'admin@example.com' },
    update: {},
    create: {
      email: 'admin@example.com',
      password: hashedPassword,
      name: 'Admin',
      role: 'ADMIN',
    },
  });

  console.log('Created admin user:', admin.email);

  // Seed default content
  const contentData = [
    { key: 'hero.headline', value: 'Happy Birthday, Sanya' },
    { key: 'hero.subheadline', value: 'Sunflowers & tiny hugs — a little page made just for you.' },
    { key: 'wishes.message', value: 'Sanya, you make even boring days sparkle. Here\'s a tiny surprise — more silly adventures ahead, promise!' },
    { key: 'wishes.hiddenLine', value: 'P.S. You\'re my favorite human to procrastinate with 🌻' },
  ];

  for (const data of contentData) {
    await prisma.content.upsert({
      where: { key: data.key },
      update: { value: data.value },
      create: data,
    });
  }

  console.log('Seeded content entries');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
