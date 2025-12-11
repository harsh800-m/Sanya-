import { Test, TestingModule } from '@nestjs/testing';
import { NotFoundException } from '@nestjs/common';
import { GalleryService } from './gallery.service';
import { PrismaService } from '@/prisma/prisma.service';

describe('GalleryService', () => {
  let service: GalleryService;
  let prismaService: PrismaService;

  const mockPrismaService = {
    galleryImage: {
      create: jest.fn(),
      findMany: jest.fn(),
      findUnique: jest.fn(),
      update: jest.fn(),
      delete: jest.fn(),
    },
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        GalleryService,
        { provide: PrismaService, useValue: mockPrismaService },
      ],
    }).compile();

    service = module.get<GalleryService>(GalleryService);
    prismaService = module.get<PrismaService>(PrismaService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('create', () => {
    it('should create a new gallery image', async () => {
      const createGalleryImageDto = {
        title: 'Gallery Image',
        imageUrl: '/images/test.jpg',
        imageAssetId: 'asset-1',
      };

      const galleryImage = {
        id: '1',
        ...createGalleryImageDto,
        description: null,
        order: 0,
        isPublished: true,
        createdAt: new Date(),
        updatedAt: new Date(),
        mediaAsset: {},
      };

      mockPrismaService.galleryImage.create.mockResolvedValue(galleryImage);

      const result = await service.create(createGalleryImageDto);

      expect(result.id).toBe('1');
      expect(result.title).toBe('Gallery Image');
      expect(mockPrismaService.galleryImage.create).toHaveBeenCalledWith({
        data: createGalleryImageDto,
        include: { mediaAsset: true },
      });
    });
  });

  describe('findAll', () => {
    it('should return published gallery images in order', async () => {
      const images = [
        {
          id: '1',
          title: 'Image 1',
          imageUrl: '/images/1.jpg',
          order: 1,
          isPublished: true,
          mediaAsset: {},
        },
      ];

      mockPrismaService.galleryImage.findMany.mockResolvedValue(images);

      const result = await service.findAll();

      expect(result).toHaveLength(1);
      expect(mockPrismaService.galleryImage.findMany).toHaveBeenCalledWith({
        where: { isPublished: true },
        include: { mediaAsset: true },
        orderBy: { order: 'asc' },
      });
    });
  });

  describe('findOne', () => {
    it('should return a single gallery image', async () => {
      const image = {
        id: '1',
        title: 'Image 1',
        imageUrl: '/images/1.jpg',
        order: 1,
        isPublished: true,
        mediaAsset: {},
      };

      mockPrismaService.galleryImage.findUnique.mockResolvedValue(image);

      const result = await service.findOne('1');

      expect(result.id).toBe('1');
      expect(result.title).toBe('Image 1');
    });

    it('should throw NotFoundException for non-existent image', async () => {
      mockPrismaService.galleryImage.findUnique.mockResolvedValue(null);

      await expect(service.findOne('invalid')).rejects.toThrow(NotFoundException);
    });
  });

  describe('update', () => {
    it('should update a gallery image', async () => {
      const updateGalleryImageDto = { title: 'Updated Image' };
      const image = {
        id: '1',
        title: 'Original Image',
        imageUrl: '/images/1.jpg',
      };

      mockPrismaService.galleryImage.findUnique.mockResolvedValue(image);
      mockPrismaService.galleryImage.update.mockResolvedValue({
        ...image,
        title: 'Updated Image',
        mediaAsset: {},
      });

      const result = await service.update('1', updateGalleryImageDto);

      expect(result.title).toBe('Updated Image');
    });

    it('should throw NotFoundException for non-existent image', async () => {
      mockPrismaService.galleryImage.findUnique.mockResolvedValue(null);

      await expect(service.update('invalid', {})).rejects.toThrow(NotFoundException);
    });
  });

  describe('remove', () => {
    it('should delete a gallery image', async () => {
      const image = {
        id: '1',
        title: 'Image 1',
        imageUrl: '/images/1.jpg',
      };

      mockPrismaService.galleryImage.findUnique.mockResolvedValue(image);
      mockPrismaService.galleryImage.delete.mockResolvedValue(image);

      const result = await service.remove('1');

      expect(result.id).toBe('1');
    });

    it('should throw NotFoundException for non-existent image', async () => {
      mockPrismaService.galleryImage.findUnique.mockResolvedValue(null);

      await expect(service.remove('invalid')).rejects.toThrow(NotFoundException);
    });
  });

  describe('reorder', () => {
    it('should reorder gallery images', async () => {
      const updates = [
        { id: '1', order: 2 },
        { id: '2', order: 1 },
      ];

      const images = [
        { id: '1', order: 2, mediaAsset: {} },
        { id: '2', order: 1, mediaAsset: {} },
      ];

      mockPrismaService.galleryImage.update
        .mockResolvedValueOnce(images[0])
        .mockResolvedValueOnce(images[1]);

      const result = await service.reorder(updates);

      expect(result).toHaveLength(2);
      expect(mockPrismaService.galleryImage.update).toHaveBeenCalledTimes(2);
    });
  });
});
