import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AuthModule } from './auth/auth.module';
import { WishesModule } from './wishes/wishes.module';
import { GalleryModule } from './gallery/gallery.module';
import { PetalsModule } from './petals/petals.module';
import { MediaModule } from './media/media.module';
import { ContentConfigModule } from './content-config/content-config.module';
import { PrismaModule } from './prisma/prisma.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    PrismaModule,
    AuthModule,
    WishesModule,
    GalleryModule,
    PetalsModule,
    MediaModule,
    ContentConfigModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
