import { Test, TestingModule } from '@nestjs/testing';
import { NotFoundException } from '@nestjs/common';
import { PetalsService } from './petals.service';
import { PrismaService } from '@/prisma/prisma.service';
import { WishesService } from '@/wishes/wishes.service';

describe('PetalsService', () => {
  let service: PetalsService;
  let prismaService: PrismaService;
  let wishesService: WishesService;

  const mockPrismaService = {
    petalMessage: {
      create: jest.fn(),
      findMany: jest.fn(),
      findUnique: jest.fn(),
      delete: jest.fn(),
    },
  };

  const mockWishesService = {
    findOne: jest.fn(),
    updateAmount: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        PetalsService,
        { provide: PrismaService, useValue: mockPrismaService },
        { provide: WishesService, useValue: mockWishesService },
      ],
    }).compile();

    service = module.get<PetalsService>(PetalsService);
    prismaService = module.get<PrismaService>(PrismaService);
    wishesService = module.get<WishesService>(WishesService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('createMessage', () => {
    it('should create a petal message and update wish amount', async () => {
      const createPetalMessageDto = {
        message: 'Great initiative!',
        amount: 100,
        senderName: 'John Doe',
        wishId: 'wish-1',
      };

      const petalMessage = {
        id: '1',
        ...createPetalMessageDto,
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      mockWishesService.findOne.mockResolvedValue({ id: 'wish-1' });
      mockPrismaService.petalMessage.create.mockResolvedValue(petalMessage);
      mockWishesService.updateAmount.mockResolvedValue({ id: 'wish-1' });

      const result = await service.createMessage(createPetalMessageDto);

      expect(result.id).toBe('1');
      expect(mockWishesService.findOne).toHaveBeenCalledWith('wish-1');
      expect(mockWishesService.updateAmount).toHaveBeenCalledWith('wish-1', 100);
    });
  });

  describe('findByWish', () => {
    it('should return petal messages for a wish', async () => {
      const messages = [
        {
          id: '1',
          message: 'Great!',
          amount: 100,
          senderName: 'John',
          wishId: 'wish-1',
        },
      ];

      mockWishesService.findOne.mockResolvedValue({ id: 'wish-1' });
      mockPrismaService.petalMessage.findMany.mockResolvedValue(messages);

      const result = await service.findByWish('wish-1');

      expect(result).toHaveLength(1);
      expect(mockPrismaService.petalMessage.findMany).toHaveBeenCalledWith({
        where: { wishId: 'wish-1' },
        orderBy: { createdAt: 'desc' },
      });
    });
  });

  describe('findOne', () => {
    it('should return a single petal message', async () => {
      const message = {
        id: '1',
        message: 'Great!',
        amount: 100,
        senderName: 'John',
        wishId: 'wish-1',
      };

      mockPrismaService.petalMessage.findUnique.mockResolvedValue(message);

      const result = await service.findOne('1');

      expect(result.id).toBe('1');
    });

    it('should throw NotFoundException for non-existent message', async () => {
      mockPrismaService.petalMessage.findUnique.mockResolvedValue(null);

      await expect(service.findOne('invalid')).rejects.toThrow(NotFoundException);
    });
  });

  describe('remove', () => {
    it('should delete a petal message and deduct amount from wish', async () => {
      const message = {
        id: '1',
        message: 'Great!',
        amount: 100,
        senderName: 'John',
        wishId: 'wish-1',
      };

      mockPrismaService.petalMessage.findUnique.mockResolvedValue(message);
      mockWishesService.updateAmount.mockResolvedValue({ id: 'wish-1' });
      mockPrismaService.petalMessage.delete.mockResolvedValue(message);

      const result = await service.remove('1');

      expect(result.id).toBe('1');
      expect(mockWishesService.updateAmount).toHaveBeenCalledWith('wish-1', -100);
    });
  });

  describe('getStats', () => {
    it('should return petal statistics for a wish', async () => {
      const messages = [
        {
          id: '1',
          message: 'Great!',
          amount: 100,
          senderName: 'John',
          wishId: 'wish-1',
        },
        {
          id: '2',
          message: 'Good!',
          amount: 50,
          senderName: 'Jane',
          wishId: 'wish-1',
        },
      ];

      mockWishesService.findOne.mockResolvedValue({ id: 'wish-1' });
      mockPrismaService.petalMessage.findMany.mockResolvedValue(messages);

      const result = await service.getStats('wish-1');

      expect(result.totalAmount).toBe(150);
      expect(result.count).toBe(2);
      expect(result.avgAmount).toBe(75);
    });
  });
});
