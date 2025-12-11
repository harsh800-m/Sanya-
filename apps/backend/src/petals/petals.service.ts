import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '@/prisma/prisma.service';
import { WishesService } from '@/wishes/wishes.service';
import { CreatePetalMessageDto } from './dto/create-petal-message.dto';

@Injectable()
export class PetalsService {
  constructor(
    private prisma: PrismaService,
    private wishesService: WishesService,
  ) {}

  async createMessage(createPetalMessageDto: CreatePetalMessageDto) {
    // Verify wish exists
    await this.wishesService.findOne(createPetalMessageDto.wishId);

    // Create petal message
    const petalMessage = await this.prisma.petalMessage.create({
      data: createPetalMessageDto,
    });

    // Update wish amount
    await this.wishesService.updateAmount(
      createPetalMessageDto.wishId,
      createPetalMessageDto.amount,
    );

    return petalMessage;
  }

  async findByWish(wishId: string) {
    // Verify wish exists
    await this.wishesService.findOne(wishId);

    return this.prisma.petalMessage.findMany({
      where: { wishId },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(id: string) {
    const petalMessage = await this.prisma.petalMessage.findUnique({
      where: { id },
    });

    if (!petalMessage) {
      throw new NotFoundException(`Petal message with id ${id} not found`);
    }

    return petalMessage;
  }

  async remove(id: string) {
    const petalMessage = await this.prisma.petalMessage.findUnique({
      where: { id },
    });

    if (!petalMessage) {
      throw new NotFoundException(`Petal message with id ${id} not found`);
    }

    // Deduct amount from wish
    await this.wishesService.updateAmount(
      petalMessage.wishId,
      -petalMessage.amount,
    );

    return this.prisma.petalMessage.delete({
      where: { id },
    });
  }

  async getStats(wishId: string) {
    await this.wishesService.findOne(wishId);

    const messages = await this.prisma.petalMessage.findMany({
      where: { wishId },
    });

    const totalAmount = messages.reduce((sum, msg) => sum + msg.amount, 0);
    const count = messages.length;
    const avgAmount = count > 0 ? totalAmount / count : 0;

    return {
      wishId,
      totalAmount,
      count,
      avgAmount,
    };
  }
}
