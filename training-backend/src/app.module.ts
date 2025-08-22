import { Module } from '@nestjs/common';
import { PrismaModule } from './prisma/prisma.module';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';
import { AdminSeederService } from './admin/AdminSeederService';
import { StatsModule } from './stats/stats.module';
import { EmailModule } from './email/email.module';

@Module({
  imports: [PrismaModule, UsersModule, AuthModule, StatsModule, EmailModule],
  controllers: [AppController],
  providers: [AppService, AdminSeederService],
})
export class AppModule {}
