import { Controller, Get, Post, Put, Delete, Param, Body } from '@nestjs/common';
import { ContentService } from './content.service';

class UpdateContentDto {
  value: string;
  type?: string;
}

@Controller('content')
export class ContentController {
  constructor(private contentService: ContentService) {}

  @Get()
  async getAllContent() {
    return this.contentService.getAllContent();
  }

  @Get(':key')
  async getContentByKey(@Param('key') key: string) {
    return this.contentService.getContentByKey(key);
  }

  @Put(':key')
  async updateContent(
    @Param('key') key: string,
    @Body() updateDto: UpdateContentDto,
  ) {
    return this.contentService.updateContent(key, updateDto.value, updateDto.type);
  }

  @Delete(':key')
  async deleteContent(@Param('key') key: string) {
    return this.contentService.deleteContent(key);
  }
}
