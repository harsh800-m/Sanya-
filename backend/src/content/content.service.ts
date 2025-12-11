import { Injectable } from '@nestjs/common';
import { PrismaService } from '../common/prisma/prisma.service';

@Injectable()
export class ContentService {
  constructor(private prisma: PrismaService) {}

  async getAllContent() {
    return this.prisma.content.findMany();
  }

  async getContentByKey(key: string) {
    return this.prisma.content.findUnique({ where: { key } });
  }

  async updateContent(key: string, value: string, type = 'text') {
    return this.prisma.content.upsert({
      where: { key },
      update: { value, type },
      create: { key, value, type },
    });
  }

  async deleteContent(key: string) {
    return this.prisma.content.delete({ where: { key } });
  }
}
