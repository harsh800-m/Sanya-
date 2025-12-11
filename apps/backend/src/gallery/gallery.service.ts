import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '@/prisma/prisma.service';
import { CreateGalleryImageDto } from './dto/create-gallery-image.dto';
import { UpdateGalleryImageDto } from './dto/update-gallery-image.dto';

@Injectable()
export class GalleryService {
  constructor(private prisma: PrismaService) {}

  async create(createGalleryImageDto: CreateGalleryImageDto) {
    return this.prisma.galleryImage.create({
      data: createGalleryImageDto,
      include: { mediaAsset: true },
    });
  }

  async findAll() {
    return this.prisma.galleryImage.findMany({
      where: { isPublished: true },
      include: { mediaAsset: true },
      orderBy: { order: 'asc' },
    });
  }

  async findAllAdmin() {
    return this.prisma.galleryImage.findMany({
      include: { mediaAsset: true },
      orderBy: { order: 'asc' },
    });
  }

  async findOne(id: string) {
    const image = await this.prisma.galleryImage.findUnique({
      where: { id },
      include: { mediaAsset: true },
    });

    if (!image) {
      throw new NotFoundException(`Gallery image with id ${id} not found`);
    }

    return image;
  }

  async update(id: string, updateGalleryImageDto: UpdateGalleryImageDto) {
    const image = await this.prisma.galleryImage.findUnique({
      where: { id },
    });

    if (!image) {
      throw new NotFoundException(`Gallery image with id ${id} not found`);
    }

    return this.prisma.galleryImage.update({
      where: { id },
      data: updateGalleryImageDto,
      include: { mediaAsset: true },
    });
  }

  async remove(id: string) {
    const image = await this.prisma.galleryImage.findUnique({
      where: { id },
    });

    if (!image) {
      throw new NotFoundException(`Gallery image with id ${id} not found`);
    }

    return this.prisma.galleryImage.delete({
      where: { id },
    });
  }

  async reorder(updates: Array<{ id: string; order: number }>) {
    const results = await Promise.all(
      updates.map((update) =>
        this.prisma.galleryImage.update({
          where: { id: update.id },
          data: { order: update.order },
          include: { mediaAsset: true },
        }),
      ),
    );

    return results;
  }
}
