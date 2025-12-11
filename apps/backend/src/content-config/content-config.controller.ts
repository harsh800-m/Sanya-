import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
} from '@nestjs/common';
import { ContentConfigService } from './content-config.service';
import { CreateContentConfigDto } from './dto/create-content-config.dto';
import { UpdateContentConfigDto } from './dto/update-content-config.dto';
import { JwtAuthGuard } from '@/auth/guards/jwt-auth.guard';

@Controller('content-config')
export class ContentConfigController {
  constructor(private contentConfigService: ContentConfigService) {}

  @Post()
  @UseGuards(JwtAuthGuard)
  async create(@Body() createContentConfigDto: CreateContentConfigDto) {
    return this.contentConfigService.create(createContentConfigDto);
  }

  @Get()
  async findAll() {
    return this.contentConfigService.findAll();
  }

  @Get('hero')
  async getHeroContent() {
    return this.contentConfigService.getHeroContent();
  }

  @Get('site-copy')
  async getSiteCopy() {
    return this.contentConfigService.getSiteCopy();
  }

  @Get('by-key/:key')
  async findByKey(@Param('key') key: string) {
    return this.contentConfigService.findByKey(key);
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return this.contentConfigService.findOne(id);
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard)
  async update(
    @Param('id') id: string,
    @Body() updateContentConfigDto: UpdateContentConfigDto,
  ) {
    return this.contentConfigService.update(id, updateContentConfigDto);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard)
  async remove(@Param('id') id: string) {
    return this.contentConfigService.remove(id);
  }
}
