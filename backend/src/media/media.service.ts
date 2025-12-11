import { Injectable } from '@nestjs/common';
import { PrismaService } from '../common/prisma/prisma.service';
import { S3Service } from './s3.service';
import { MediaType } from '@prisma/client';

@Injectable()
export class MediaService {
  constructor(
    private prisma: PrismaService,
    private s3Service: S3Service,
  ) {}

  async uploadFile(file: Express.Multer.File, type: MediaType, caption?: string) {
    // Upload to S3
    const s3Result = await this.s3Service.uploadFile(file);

    // Save to database
    const media = await this.prisma.media.create({
      data: {
        filename: s3Result.key,
        originalName: file.originalname,
        mimeType: file.mimetype,
        size: file.size,
        url: s3Result.url,
        s3Key: s3Result.key,
        type,
        caption,
      },
    });

    return media;
  }

  async getAllMedia() {
    return this.prisma.media.findMany({
      orderBy: { createdAt: 'desc' },
    });
  }

  async getMediaById(id: string) {
    return this.prisma.media.findUnique({ where: { id } });
  }

  async deleteMedia(id: string) {
    const media = await this.prisma.media.findUnique({ where: { id } });
    
    if (media?.s3Key) {
      await this.s3Service.deleteFile(media.s3Key);
    }

    return this.prisma.media.delete({ where: { id } });
  }

  async getSignedUrl(key: string, expiresIn = 3600) {
    return this.s3Service.getSignedUrl(key, expiresIn);
  }
}
