import { Module } from '@nestjs/common';
import { ContentConfigService } from './content-config.service';
import { ContentConfigController } from './content-config.controller';
import { PrismaModule } from '@/prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  providers: [ContentConfigService],
  controllers: [ContentConfigController],
  exports: [ContentConfigService],
})
export class ContentConfigModule {}
