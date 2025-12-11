import {
  Controller,
  Post,
  Get,
  Delete,
  Param,
  UseInterceptors,
  UploadedFile,
  Body,
  ParseFilePipe,
  MaxFileSizeValidator,
  FileTypeValidator,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { MediaService } from './media.service';
import { MediaType } from '@prisma/client';

@Controller('media')
export class MediaController {
  constructor(private mediaService: MediaService) {}

  @Post('upload')
  @UseInterceptors(FileInterceptor('file'))
  async uploadFile(
    @UploadedFile(
      new ParseFilePipe({
        validators: [
          new MaxFileSizeValidator({ maxSize: 200 * 1024 * 1024 }), // 200MB
        ],
      }),
    )
    file: Express.Multer.File,
    @Body('type') type: MediaType,
    @Body('caption') caption?: string,
  ) {
    return this.mediaService.uploadFile(file, type, caption);
  }

  @Get()
  async getAllMedia() {
    return this.mediaService.getAllMedia();
  }

  @Get(':id')
  async getMediaById(@Param('id') id: string) {
    return this.mediaService.getMediaById(id);
  }

  @Delete(':id')
  async deleteMedia(@Param('id') id: string) {
    return this.mediaService.deleteMedia(id);
  }

  @Get(':id/signed-url')
  async getSignedUrl(@Param('id') id: string) {
    const media = await this.mediaService.getMediaById(id);
    if (!media?.s3Key) {
      throw new Error('Media not found');
    }
    const url = await this.mediaService.getSignedUrl(media.s3Key);
    return { url };
  }
}
