import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '@/prisma/prisma.service';
import { CreateContentConfigDto } from './dto/create-content-config.dto';
import { UpdateContentConfigDto } from './dto/update-content-config.dto';

@Injectable()
export class ContentConfigService {
  constructor(private prisma: PrismaService) {}

  async create(createContentConfigDto: CreateContentConfigDto) {
    return this.prisma.contentConfig.create({
      data: createContentConfigDto,
    });
  }

  async findAll() {
    return this.prisma.contentConfig.findMany();
  }

  async findByKey(key: string) {
    const config = await this.prisma.contentConfig.findUnique({
      where: { key },
    });

    if (!config) {
      throw new NotFoundException(`Content config with key ${key} not found`);
    }

    return config;
  }

  async findOne(id: string) {
    const config = await this.prisma.contentConfig.findUnique({
      where: { id },
    });

    if (!config) {
      throw new NotFoundException(`Content config with id ${id} not found`);
    }

    return config;
  }

  async update(id: string, updateContentConfigDto: UpdateContentConfigDto) {
    const config = await this.prisma.contentConfig.findUnique({
      where: { id },
    });

    if (!config) {
      throw new NotFoundException(`Content config with id ${id} not found`);
    }

    return this.prisma.contentConfig.update({
      where: { id },
      data: updateContentConfigDto,
    });
  }

  async remove(id: string) {
    const config = await this.prisma.contentConfig.findUnique({
      where: { id },
    });

    if (!config) {
      throw new NotFoundException(`Content config with id ${id} not found`);
    }

    return this.prisma.contentConfig.delete({
      where: { id },
    });
  }

  async getHeroContent() {
    const title = await this.findByKey('hero_title').catch(() => null);
    const subtitle = await this.findByKey('hero_subtitle').catch(() => null);

    return {
      title: title?.value || 'Welcome',
      subtitle: subtitle?.value || '',
    };
  }

  async getSiteCopy() {
    const config = await this.findByKey('site_copy').catch(() => null);
    return {
      copy: config?.value || '',
    };
  }
}
