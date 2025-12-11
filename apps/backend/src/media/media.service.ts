import { Injectable, BadRequestException } from '@nestjs/common';
import { PrismaService } from '@/prisma/prisma.service';
import { S3Service } from './services/s3.service';
import { MinioService } from './services/minio.service';

@Injectable()
export class MediaService {
  private storageService: S3Service | MinioService;

  constructor(
    private prisma: PrismaService,
    private s3Service: S3Service,
    private minioService: MinioService,
  ) {
    this.initializeStorageService();
  }

  private initializeStorageService() {
    const storageType = process.env.STORAGE_TYPE || 'minio';

    if (storageType === 's3') {
      this.storageService = this.s3Service;
    } else {
      this.storageService = this.minioService;
    }
  }

  async uploadFile(
    file: Express.Multer.File,
    isPublic: boolean = false,
  ): Promise<any> {
    if (!file) {
      throw new BadRequestException('No file provided');
    }

    // Validate file
    this.validateFile(file);

    // Upload to storage
    const uploadResult = await this.storageService.uploadFile(file, isPublic);

    // Save metadata to database
    const mediaAsset = await this.prisma.mediaAsset.create({
      data: {
        filename: file.originalname,
        mimeType: file.mimetype,
        size: file.size,
        storageType: process.env.STORAGE_TYPE || 'minio',
        bucketName: uploadResult.bucketName,
        objectKey: uploadResult.objectKey,
        isPublic,
      },
    });

    return {
      id: mediaAsset.id,
      filename: mediaAsset.filename,
      mimeType: mediaAsset.mimeType,
      size: mediaAsset.size,
      uploadedAt: mediaAsset.uploadedAt,
      signedUrl: uploadResult.signedUrl,
    };
  }

  async getSignedUrl(
    mediaAssetId: string,
    expiresIn: number = 3600,
  ): Promise<string> {
    const mediaAsset = await this.prisma.mediaAsset.findUnique({
      where: { id: mediaAssetId },
    });

    if (!mediaAsset) {
      throw new BadRequestException('Media asset not found');
    }

    return this.storageService.getSignedUrl(
      mediaAsset.objectKey,
      mediaAsset.bucketName,
      expiresIn,
    );
  }

  async deleteFile(mediaAssetId: string): Promise<void> {
    const mediaAsset = await this.prisma.mediaAsset.findUnique({
      where: { id: mediaAssetId },
    });

    if (!mediaAsset) {
      throw new BadRequestException('Media asset not found');
    }

    await this.storageService.deleteFile(
      mediaAsset.objectKey,
      mediaAsset.bucketName,
    );

    await this.prisma.mediaAsset.delete({
      where: { id: mediaAssetId },
    });
  }

  private validateFile(file: Express.Multer.File) {
    const allowedMimes = [
      'image/jpeg',
      'image/png',
      'image/webp',
      'image/gif',
      'application/pdf',
    ];
    const maxSize = 50 * 1024 * 1024; // 50MB

    if (!allowedMimes.includes(file.mimetype)) {
      throw new BadRequestException('File type not allowed');
    }

    if (file.size > maxSize) {
      throw new BadRequestException('File size exceeds maximum limit');
    }
  }
}
