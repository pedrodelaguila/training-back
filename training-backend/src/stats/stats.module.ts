import { Module } from '@nestjs/common';
import { UsersService } from '../users/users.service';
import { PrismaService } from '../prisma/prisma.service';
import { StatsService } from './stats.service';
import { StatsController } from './stats.controller';
import { UserRepositoryImplementation } from '../users/user.repositoryimplementation'; // Asegúrate de crear StatsController si es necesario
@Module({
  controllers: [StatsController], // Asegúrate de crear StatsController si es necesario
  providers: [
    UsersService,
    PrismaService,
    StatsService,
    { provide: 'UserRepository', useClass: UserRepositoryImplementation },
  ],
  exports: [StatsService], // Exportamos para que otros módulos lo usen
})
export class StatsModule {}
