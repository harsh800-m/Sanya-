import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('Starting seed...');

  // Clear existing data
  await prisma.petalMessage.deleteMany();
  await prisma.galleryImage.deleteMany();
  await prisma.mediaAsset.deleteMany();
  await prisma.wish.deleteMany();
  await prisma.contentConfig.deleteMany();
  await prisma.adminUser.deleteMany();

  // Create admin user
  const hashedPassword = 'admin123'; // In real app, use bcrypt
  const adminUser = await prisma.adminUser.create({
    data: {
      email: 'admin@wishes.local',
      username: 'admin',
      password: hashedPassword,
      isActive: true,
    },
  });
  console.log('Created admin user:', adminUser.email);

  // Create sample wishes
  const wish1 = await prisma.wish.create({
    data: {
      title: 'Educational Fund',
      description: 'Help me pursue my dream of higher education',
      category: 'education',
      targetAmount: 5000,
      currentAmount: 1200,
    },
  });

  const wish2 = await prisma.wish.create({
    data: {
      title: 'Emergency Medical',
      description: 'Supporting healthcare needs for the community',
      category: 'health',
      targetAmount: 3000,
      currentAmount: 800,
    },
  });

  console.log('Created sample wishes');

  // Create media assets
  const asset1 = await prisma.mediaAsset.create({
    data: {
      filename: 'gallery-image-1.jpg',
      mimeType: 'image/jpeg',
      size: 102400,
      storageType: 'minio',
      bucketName: 'wishes-media',
      objectKey: 'gallery/image-1.jpg',
      isPublic: true,
    },
  });

  const asset2 = await prisma.mediaAsset.create({
    data: {
      filename: 'gallery-image-2.jpg',
      mimeType: 'image/jpeg',
      size: 153600,
      storageType: 'minio',
      bucketName: 'wishes-media',
      objectKey: 'gallery/image-2.jpg',
      isPublic: true,
    },
  });

  console.log('Created media assets');

  // Create gallery images
  await prisma.galleryImage.create({
    data: {
      title: 'Community Garden',
      description: 'Our growing community garden project',
      imageUrl: '/media/gallery/image-1.jpg',
      imageAssetId: asset1.id,
      order: 1,
      isPublished: true,
    },
  });

  await prisma.galleryImage.create({
    data: {
      title: 'Educational Workshop',
      description: 'Students participating in our workshop',
      imageUrl: '/media/gallery/image-2.jpg',
      imageAssetId: asset2.id,
      order: 2,
      isPublished: true,
    },
  });

  console.log('Created gallery images');

  // Create petal messages (donations/messages)
  await prisma.petalMessage.create({
    data: {
      message: 'Great initiative! Wishing you all the best.',
      amount: 100,
      senderName: 'John Doe',
      wishId: wish1.id,
    },
  });

  await prisma.petalMessage.create({
    data: {
      message: 'Supporting education for all!',
      amount: 50,
      senderName: 'Jane Smith',
      wishId: wish1.id,
    },
  });

  console.log('Created petal messages');

  // Create content config
  await prisma.contentConfig.create({
    data: {
      key: 'hero_title',
      value: 'Welcome to Wishes',
      description: 'Main hero title',
    },
  });

  await prisma.contentConfig.create({
    data: {
      key: 'hero_subtitle',
      value: 'Help make dreams come true',
      description: 'Main hero subtitle',
    },
  });

  await prisma.contentConfig.create({
    data: {
      key: 'site_copy',
      value: 'A platform to support meaningful wishes and create positive change in our community.',
      description: 'Main site copy',
    },
  });

  console.log('Created content config');

  console.log('Seed completed successfully!');
}

main()
  .catch((e) => {
    console.error('Seed failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
