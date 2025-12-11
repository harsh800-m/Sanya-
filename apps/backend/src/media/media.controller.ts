import {
  Controller,
  Post,
  Get,
  Delete,
  Param,
  UseInterceptors,
  UploadedFile,
  Query,
  UseGuards,
  BadRequestException,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { MediaService } from './media.service';
import { JwtAuthGuard } from '@/auth/guards/jwt-auth.guard';

@Controller('media')
export class MediaController {
  constructor(private mediaService: MediaService) {}

  @Post('upload')
  @UseGuards(JwtAuthGuard)
  @UseInterceptors(FileInterceptor('file'))
  async upload(
    @UploadedFile() file: Express.Multer.File,
    @Query('public') isPublic: string = 'false',
  ) {
    const publicFlag = isPublic === 'true';
    return this.mediaService.uploadFile(file, publicFlag);
  }

  @Get('signed-url/:id')
  async getSignedUrl(
    @Param('id') id: string,
    @Query('expiresIn') expiresIn: string = '3600',
  ) {
    const expires = parseInt(expiresIn, 10);
    if (isNaN(expires) || expires < 0) {
      throw new BadRequestException('Invalid expiresIn value');
    }

    const signedUrl = await this.mediaService.getSignedUrl(id, expires);
    return { signedUrl };
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard)
  async delete(@Param('id') id: string) {
    await this.mediaService.deleteFile(id);
    return { success: true };
  }
}
