import { Injectable } from '@nestjs/common';
import { User, Prisma } from '../../generated/prisma';
import { UserRepository } from './user.repository';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class UserRepositoryImplementation implements UserRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findById(id: number): Promise<User | null> {
    if (isNaN(id)) {
      throw new Error('Invalid user id');
    }
    return this.prisma.user.findUnique({
      where: { id },
    });
  }

  async findByUsername(username: string): Promise<User | null> {
    return this.prisma.user.findUnique({ where: { username } });
  }

  async createUser(data: Partial<User>): Promise<User> {
    return this.prisma.user.create({
      data: data as Prisma.UserCreateInput,
    });
  }

  async updateUser(id: number, data: Partial<User>): Promise<User> {
    return this.prisma.user.update({
      where: { id },
      data,
    });
  }

  async deleteUser(id: number): Promise<User> {
    return this.prisma.user.delete({
      where: { id },
    });
  }

  async findAllUsers(): Promise<User[]> {
    return this.prisma.user.findMany();
  }

  async deleteAllUsers(): Promise<void> {
    await this.prisma.user.deleteMany();
  }

  async findByEmail(email: string): Promise<User | null> {
    return this.prisma.user.findUnique({ where: { email } });
  }
}
