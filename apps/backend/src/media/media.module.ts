import { Module } from '@nestjs/common';
import { MediaService } from './media.service';
import { MediaController } from './media.controller';
import { PrismaModule } from '@/prisma/prisma.module';
import { S3Service } from './services/s3.service';
import { MinioService } from './services/minio.service';

@Module({
  imports: [PrismaModule],
  providers: [MediaService, S3Service, MinioService],
  controllers: [MediaController],
  exports: [MediaService],
})
export class MediaModule {}
