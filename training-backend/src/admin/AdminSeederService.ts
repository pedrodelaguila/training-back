import { Inject, Injectable, OnModuleInit } from '@nestjs/common';
import type { UserRepository } from '../users/user.repository';
import { Role } from '../../generated/prisma';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AdminSeederService implements OnModuleInit {
  constructor(
    @Inject('UserRepository') private userRepository: UserRepository,
  ) {}

  async onModuleInit() {
    const adminUser = await this.userRepository.findByUsername('admin');
    if (!adminUser) {
      console.log('Creating admin user...');
      const hashedPassword = await bcrypt.hash('adminpassword', 10);
      await this.userRepository.createUser({
        username: 'admin',
        password: hashedPassword,
        email: 'admin@gmail.com',
        role: Role.admin,
      });
      console.log('Admin user created successfully!');
    }
  }
}
