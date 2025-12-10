import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { CacheModule } from '@nestjs/cache-manager';
import { BullModule } from '@nestjs/bull';
import { AuthModule } from './modules/auth/auth.module';
import { UsersModule } from './modules/users/users.module';
import { LessonsModule } from './modules/lessons/lessons.module';
import { AiModule } from './modules/ai/ai.module';
import { DatabaseModule } from './database/database.module';

@Module({
  imports: [
    // Configuration
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),

    // Cache - in-memory for now (can be replaced with Redis later)
    CacheModule.register({
      isGlobal: true,
      ttl: 3600,
    }),

    // Bull Queue with Redis
    BullModule.forRootAsync({
      useFactory: () => ({
        redis: {
          host: process.env.REDIS_HOST || 'redis',
          port: parseInt(process.env.REDIS_PORT || '6379', 10),
        },
      }),
    }),

    // Feature modules
    DatabaseModule,
    AuthModule,
    UsersModule,
    LessonsModule,
    AiModule,
  ],
})
export class AppModule {}
