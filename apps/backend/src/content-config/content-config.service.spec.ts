import { Test, TestingModule } from '@nestjs/testing';
import { NotFoundException } from '@nestjs/common';
import { ContentConfigService } from './content-config.service';
import { PrismaService } from '@/prisma/prisma.service';

describe('ContentConfigService', () => {
  let service: ContentConfigService;
  let prismaService: PrismaService;

  const mockPrismaService = {
    contentConfig: {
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
        ContentConfigService,
        { provide: PrismaService, useValue: mockPrismaService },
      ],
    }).compile();

    service = module.get<ContentConfigService>(ContentConfigService);
    prismaService = module.get<PrismaService>(PrismaService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('create', () => {
    it('should create content config', async () => {
      const createContentConfigDto = {
        key: 'hero_title',
        value: 'Welcome',
      };

      const config = {
        id: '1',
        ...createContentConfigDto,
        description: null,
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      mockPrismaService.contentConfig.create.mockResolvedValue(config);

      const result = await service.create(createContentConfigDto);

      expect(result.id).toBe('1');
      expect(result.key).toBe('hero_title');
    });
  });

  describe('findAll', () => {
    it('should return all content configs', async () => {
      const configs = [
        { id: '1', key: 'hero_title', value: 'Welcome' },
      ];

      mockPrismaService.contentConfig.findMany.mockResolvedValue(configs);

      const result = await service.findAll();

      expect(result).toHaveLength(1);
    });
  });

  describe('findByKey', () => {
    it('should return content config by key', async () => {
      const config = {
        id: '1',
        key: 'hero_title',
        value: 'Welcome',
      };

      mockPrismaService.contentConfig.findUnique.mockResolvedValue(config);

      const result = await service.findByKey('hero_title');

      expect(result.key).toBe('hero_title');
    });

    it('should throw NotFoundException for non-existent key', async () => {
      mockPrismaService.contentConfig.findUnique.mockResolvedValue(null);

      await expect(service.findByKey('invalid')).rejects.toThrow(NotFoundException);
    });
  });

  describe('findOne', () => {
    it('should return content config by id', async () => {
      const config = {
        id: '1',
        key: 'hero_title',
        value: 'Welcome',
      };

      mockPrismaService.contentConfig.findUnique.mockResolvedValue(config);

      const result = await service.findOne('1');

      expect(result.id).toBe('1');
    });

    it('should throw NotFoundException for non-existent id', async () => {
      mockPrismaService.contentConfig.findUnique.mockResolvedValue(null);

      await expect(service.findOne('invalid')).rejects.toThrow(NotFoundException);
    });
  });

  describe('update', () => {
    it('should update content config', async () => {
      const updateContentConfigDto = { value: 'Updated' };
      const config = { id: '1', key: 'hero_title', value: 'Welcome' };

      mockPrismaService.contentConfig.findUnique.mockResolvedValue(config);
      mockPrismaService.contentConfig.update.mockResolvedValue({
        ...config,
        value: 'Updated',
      });

      const result = await service.update('1', updateContentConfigDto);

      expect(result.value).toBe('Updated');
    });
  });

  describe('remove', () => {
    it('should delete content config', async () => {
      const config = { id: '1', key: 'hero_title', value: 'Welcome' };

      mockPrismaService.contentConfig.findUnique.mockResolvedValue(config);
      mockPrismaService.contentConfig.delete.mockResolvedValue(config);

      const result = await service.remove('1');

      expect(result.id).toBe('1');
    });
  });

  describe('getHeroContent', () => {
    it('should return hero content', async () => {
      mockPrismaService.contentConfig.findUnique
        .mockResolvedValueOnce({ value: 'Welcome' })
        .mockResolvedValueOnce({ value: 'Help us' });

      const result = await service.getHeroContent();

      expect(result.title).toBe('Welcome');
      expect(result.subtitle).toBe('Help us');
    });
  });

  describe('getSiteCopy', () => {
    it('should return site copy', async () => {
      mockPrismaService.contentConfig.findUnique.mockResolvedValue({
        value: 'This is our site copy',
      });

      const result = await service.getSiteCopy();

      expect(result.copy).toBe('This is our site copy');
    });
  });
});
