import { Test, TestingModule } from '@nestjs/testing';
import { BadRequestException } from '@nestjs/common';
import { MediaService } from './media.service';
import { PrismaService } from '@/prisma/prisma.service';
import { S3Service } from './services/s3.service';
import { MinioService } from './services/minio.service';

describe('MediaService', () => {
  let service: MediaService;
  let prismaService: PrismaService;
  let s3Service: S3Service;
  let minioService: MinioService;

  const mockPrismaService = {
    mediaAsset: {
      create: jest.fn(),
      findUnique: jest.fn(),
      delete: jest.fn(),
    },
  };

  const mockS3Service = {
    uploadFile: jest.fn(),
    getSignedUrl: jest.fn(),
    deleteFile: jest.fn(),
  };

  const mockMinioService = {
    uploadFile: jest.fn(),
    getSignedUrl: jest.fn(),
    deleteFile: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        MediaService,
        { provide: PrismaService, useValue: mockPrismaService },
        { provide: S3Service, useValue: mockS3Service },
        { provide: MinioService, useValue: mockMinioService },
      ],
    }).compile();

    service = module.get<MediaService>(MediaService);
    prismaService = module.get<PrismaService>(PrismaService);
    s3Service = module.get<S3Service>(S3Service);
    minioService = module.get<MinioService>(MinioService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('uploadFile', () => {
    it('should upload a file and save metadata', async () => {
      const file = {
        buffer: Buffer.from('test'),
        originalname: 'test.jpg',
        mimetype: 'image/jpeg',
        size: 1024,
      } as Express.Multer.File;

      const uploadResult = {
        signedUrl: 'http://signed-url',
        objectKey: 'uploads/test.jpg',
        bucketName: 'wishes-media',
      };

      const mediaAsset = {
        id: 'asset-1',
        filename: 'test.jpg',
        mimeType: 'image/jpeg',
        size: 1024,
        uploadedAt: new Date(),
      };

      mockMinioService.uploadFile.mockResolvedValue(uploadResult);
      mockPrismaService.mediaAsset.create.mockResolvedValue(mediaAsset);

      const result = await service.uploadFile(file, false);

      expect(result).toHaveProperty('id');
      expect(result).toHaveProperty('filename');
      expect(result).toHaveProperty('signedUrl');
    });

    it('should throw BadRequestException when no file is provided', async () => {
      await expect(service.uploadFile(null, false)).rejects.toThrow(BadRequestException);
    });

    it('should throw BadRequestException for unsupported file type', async () => {
      const file = {
        buffer: Buffer.from('test'),
        originalname: 'test.exe',
        mimetype: 'application/x-msdownload',
        size: 1024,
      } as Express.Multer.File;

      await expect(service.uploadFile(file, false)).rejects.toThrow(BadRequestException);
    });

    it('should throw BadRequestException for oversized file', async () => {
      const file = {
        buffer: Buffer.from('test'),
        originalname: 'test.jpg',
        mimetype: 'image/jpeg',
        size: 100 * 1024 * 1024,
      } as Express.Multer.File;

      await expect(service.uploadFile(file, false)).rejects.toThrow(BadRequestException);
    });
  });

  describe('getSignedUrl', () => {
    it('should return a signed URL for a media asset', async () => {
      const mediaAsset = {
        id: 'asset-1',
        objectKey: 'uploads/test.jpg',
        bucketName: 'wishes-media',
      };

      mockPrismaService.mediaAsset.findUnique.mockResolvedValue(mediaAsset);
      mockMinioService.getSignedUrl.mockResolvedValue('http://signed-url');

      const result = await service.getSignedUrl('asset-1', 3600);

      expect(result).toBe('http://signed-url');
    });

    it('should throw BadRequestException for non-existent media asset', async () => {
      mockPrismaService.mediaAsset.findUnique.mockResolvedValue(null);

      await expect(service.getSignedUrl('invalid')).rejects.toThrow(BadRequestException);
    });
  });

  describe('deleteFile', () => {
    it('should delete a file and remove metadata', async () => {
      const mediaAsset = {
        id: 'asset-1',
        objectKey: 'uploads/test.jpg',
        bucketName: 'wishes-media',
      };

      mockPrismaService.mediaAsset.findUnique.mockResolvedValue(mediaAsset);
      mockMinioService.deleteFile.mockResolvedValue(undefined);
      mockPrismaService.mediaAsset.delete.mockResolvedValue(mediaAsset);

      await service.deleteFile('asset-1');

      expect(mockMinioService.deleteFile).toHaveBeenCalledWith('uploads/test.jpg', 'wishes-media');
      expect(mockPrismaService.mediaAsset.delete).toHaveBeenCalledWith({
        where: { id: 'asset-1' },
      });
    });

    it('should throw BadRequestException for non-existent media asset', async () => {
      mockPrismaService.mediaAsset.findUnique.mockResolvedValue(null);

      await expect(service.deleteFile('invalid')).rejects.toThrow(BadRequestException);
    });
  });
});
