import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '@/prisma/prisma.service';
import { CreateWishDto } from './dto/create-wish.dto';
import { UpdateWishDto } from './dto/update-wish.dto';

@Injectable()
export class WishesService {
  constructor(private prisma: PrismaService) {}

  async create(createWishDto: CreateWishDto) {
    return this.prisma.wish.create({
      data: createWishDto,
    });
  }

  async findAll() {
    return this.prisma.wish.findMany({
      include: {
        petalMessages: {
          orderBy: { createdAt: 'desc' },
        },
      },
    });
  }

  async findOne(id: string) {
    const wish = await this.prisma.wish.findUnique({
      where: { id },
      include: {
        petalMessages: {
          orderBy: { createdAt: 'desc' },
        },
      },
    });

    if (!wish) {
      throw new NotFoundException(`Wish with id ${id} not found`);
    }

    return wish;
  }

  async update(id: string, updateWishDto: UpdateWishDto) {
    const wish = await this.prisma.wish.findUnique({
      where: { id },
    });

    if (!wish) {
      throw new NotFoundException(`Wish with id ${id} not found`);
    }

    return this.prisma.wish.update({
      where: { id },
      data: updateWishDto,
      include: {
        petalMessages: {
          orderBy: { createdAt: 'desc' },
        },
      },
    });
  }

  async remove(id: string) {
    const wish = await this.prisma.wish.findUnique({
      where: { id },
    });

    if (!wish) {
      throw new NotFoundException(`Wish with id ${id} not found`);
    }

    return this.prisma.wish.delete({
      where: { id },
    });
  }

  async updateAmount(id: string, amount: number) {
    const wish = await this.prisma.wish.findUnique({
      where: { id },
    });

    if (!wish) {
      throw new NotFoundException(`Wish with id ${id} not found`);
    }

    return this.prisma.wish.update({
      where: { id },
      data: {
        currentAmount: {
          increment: amount,
        },
      },
    });
  }
}
