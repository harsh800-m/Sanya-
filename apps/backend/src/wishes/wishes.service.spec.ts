import { Test, TestingModule } from '@nestjs/testing';
import { NotFoundException } from '@nestjs/common';
import { WishesService } from './wishes.service';
import { PrismaService } from '@/prisma/prisma.service';

describe('WishesService', () => {
  let service: WishesService;
  let prismaService: PrismaService;

  const mockPrismaService = {
    wish: {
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
        WishesService,
        { provide: PrismaService, useValue: mockPrismaService },
      ],
    }).compile();

    service = module.get<WishesService>(WishesService);
    prismaService = module.get<PrismaService>(PrismaService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('create', () => {
    it('should create a new wish', async () => {
      const createWishDto = {
        title: 'Test Wish',
        description: 'Test Description',
        targetAmount: 1000,
      };

      const wish = {
        id: '1',
        ...createWishDto,
        currentAmount: 0,
        category: null,
        imageUrl: null,
        endDate: null,
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      mockPrismaService.wish.create.mockResolvedValue(wish);

      const result = await service.create(createWishDto);

      expect(result.id).toBe('1');
      expect(result.title).toBe('Test Wish');
      expect(mockPrismaService.wish.create).toHaveBeenCalledWith({
        data: createWishDto,
      });
    });
  });

  describe('findAll', () => {
    it('should return all wishes with petal messages', async () => {
      const wishes = [
        {
          id: '1',
          title: 'Wish 1',
          targetAmount: 1000,
          currentAmount: 0,
          petalMessages: [],
        },
      ];

      mockPrismaService.wish.findMany.mockResolvedValue(wishes);

      const result = await service.findAll();

      expect(result).toHaveLength(1);
      expect(mockPrismaService.wish.findMany).toHaveBeenCalled();
    });
  });

  describe('findOne', () => {
    it('should return a single wish by id', async () => {
      const wish = {
        id: '1',
        title: 'Wish 1',
        targetAmount: 1000,
        currentAmount: 0,
        petalMessages: [],
      };

      mockPrismaService.wish.findUnique.mockResolvedValue(wish);

      const result = await service.findOne('1');

      expect(result.id).toBe('1');
      expect(result.title).toBe('Wish 1');
    });

    it('should throw NotFoundException for non-existent wish', async () => {
      mockPrismaService.wish.findUnique.mockResolvedValue(null);

      await expect(service.findOne('invalid')).rejects.toThrow(NotFoundException);
    });
  });

  describe('update', () => {
    it('should update a wish', async () => {
      const updateWishDto = { title: 'Updated Wish' };
      const wish = {
        id: '1',
        title: 'Original Wish',
        targetAmount: 1000,
        currentAmount: 0,
      };

      mockPrismaService.wish.findUnique.mockResolvedValue(wish);
      mockPrismaService.wish.update.mockResolvedValue({
        ...wish,
        title: 'Updated Wish',
        petalMessages: [],
      });

      const result = await service.update('1', updateWishDto);

      expect(result.title).toBe('Updated Wish');
      expect(mockPrismaService.wish.update).toHaveBeenCalledWith({
        where: { id: '1' },
        data: updateWishDto,
        include: { petalMessages: { orderBy: { createdAt: 'desc' } } },
      });
    });

    it('should throw NotFoundException for non-existent wish', async () => {
      mockPrismaService.wish.findUnique.mockResolvedValue(null);

      await expect(service.update('invalid', {})).rejects.toThrow(NotFoundException);
    });
  });

  describe('remove', () => {
    it('should delete a wish', async () => {
      const wish = {
        id: '1',
        title: 'Wish 1',
        targetAmount: 1000,
        currentAmount: 0,
      };

      mockPrismaService.wish.findUnique.mockResolvedValue(wish);
      mockPrismaService.wish.delete.mockResolvedValue(wish);

      const result = await service.remove('1');

      expect(result.id).toBe('1');
      expect(mockPrismaService.wish.delete).toHaveBeenCalledWith({
        where: { id: '1' },
      });
    });

    it('should throw NotFoundException for non-existent wish', async () => {
      mockPrismaService.wish.findUnique.mockResolvedValue(null);

      await expect(service.remove('invalid')).rejects.toThrow(NotFoundException);
    });
  });

  describe('updateAmount', () => {
    it('should increment wish amount', async () => {
      const wish = {
        id: '1',
        title: 'Wish 1',
        targetAmount: 1000,
        currentAmount: 100,
      };

      mockPrismaService.wish.findUnique.mockResolvedValue(wish);
      mockPrismaService.wish.update.mockResolvedValue({
        ...wish,
        currentAmount: 150,
      });

      const result = await service.updateAmount('1', 50);

      expect(result.currentAmount).toBe(150);
      expect(mockPrismaService.wish.update).toHaveBeenCalledWith({
        where: { id: '1' },
        data: { currentAmount: { increment: 50 } },
      });
    });

    it('should throw NotFoundException for non-existent wish', async () => {
      mockPrismaService.wish.findUnique.mockResolvedValue(null);

      await expect(service.updateAmount('invalid', 50)).rejects.toThrow(NotFoundException);
    });
  });
});
