import { Module } from '@nestjs/common';
import { EmailService } from './email.service';
import { EmailController } from './email.controller';
import { PrismaService } from 'src/prisma/prisma.service';
import { AuthModule } from '../auth/auth.module';
import { StatsModule } from '../stats/stats.module';
import { UsersModule } from '../users/users.module';
import { SendgridEmailService } from './sendgrid.email.service'; // Importa el AuthModule para usar Passport

@Module({
  imports: [AuthModule, StatsModule, UsersModule],
  controllers: [EmailController],
  providers: [EmailService, PrismaService, SendgridEmailService],
  exports: [EmailService], // Exportamos EmailService para que otros módulos lo usen
})
export class EmailModule {}
