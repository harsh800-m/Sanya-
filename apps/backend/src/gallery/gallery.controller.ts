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
import { GalleryService } from './gallery.service';
import { CreateGalleryImageDto } from './dto/create-gallery-image.dto';
import { UpdateGalleryImageDto } from './dto/update-gallery-image.dto';
import { JwtAuthGuard } from '@/auth/guards/jwt-auth.guard';

@Controller('gallery')
export class GalleryController {
  constructor(private galleryService: GalleryService) {}

  @Post()
  @UseGuards(JwtAuthGuard)
  async create(@Body() createGalleryImageDto: CreateGalleryImageDto) {
    return this.galleryService.create(createGalleryImageDto);
  }

  @Get()
  async findAll() {
    return this.galleryService.findAll();
  }

  @Get('admin/all')
  @UseGuards(JwtAuthGuard)
  async findAllAdmin() {
    return this.galleryService.findAllAdmin();
  }

  @Patch('admin/reorder')
  @UseGuards(JwtAuthGuard)
  async reorder(@Body() updates: Array<{ id: string; order: number }>) {
    return this.galleryService.reorder(updates);
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return this.galleryService.findOne(id);
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard)
  async update(
    @Param('id') id: string,
    @Body() updateGalleryImageDto: UpdateGalleryImageDto,
  ) {
    return this.galleryService.update(id, updateGalleryImageDto);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard)
  async remove(@Param('id') id: string) {
    return this.galleryService.remove(id);
  }
}
