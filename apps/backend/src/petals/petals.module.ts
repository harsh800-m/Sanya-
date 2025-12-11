import { Module } from '@nestjs/common';
import { PetalsService } from './petals.service';
import { PetalsController } from './petals.controller';
import { PrismaModule } from '@/prisma/prisma.module';
import { WishesModule } from '@/wishes/wishes.module';

@Module({
  imports: [PrismaModule, WishesModule],
  providers: [PetalsService],
  controllers: [PetalsController],
  exports: [PetalsService],
})
export class PetalsModule {}
