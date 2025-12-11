import { Controller, Get, Post, Delete, Param, Body } from '@nestjs/common';
import { PetalsService } from './petals.service';
import { CreatePetalMessageDto } from './dto/create-petal-message.dto';

@Controller('petals')
export class PetalsController {
  constructor(private petalsService: PetalsService) {}

  @Post()
  async create(@Body() createPetalMessageDto: CreatePetalMessageDto) {
    return this.petalsService.createMessage(createPetalMessageDto);
  }

  @Get('wish/:wishId/stats')
  async getStats(@Param('wishId') wishId: string) {
    return this.petalsService.getStats(wishId);
  }

  @Get('wish/:wishId')
  async findByWish(@Param('wishId') wishId: string) {
    return this.petalsService.findByWish(wishId);
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return this.petalsService.findOne(id);
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    return this.petalsService.remove(id);
  }
}
