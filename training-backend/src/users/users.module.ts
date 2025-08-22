// src/users/users.module.ts
import { Module } from '@nestjs/common';
import { UsersService } from './users.service';
import { PrismaService } from 'src/prisma/prisma.service';
import { UsersController } from './users.controller';
import { UserRepositoryImplementation } from './user.repositoryimplementation';

@Module({
  controllers: [UsersController],
  providers: [
    UsersService,
    PrismaService,
    UserRepositoryImplementation,
    { provide: 'UserRepository', useClass: UserRepositoryImplementation },
  ],
  exports: [UsersService, 'UserRepository'], // Exportamos para que otros módulos lo usen
})
export class UsersModule {}
