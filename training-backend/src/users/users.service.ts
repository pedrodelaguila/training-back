import { ConflictException, Inject, Injectable } from '@nestjs/common';
import { CreateUserDto } from './userdtos/create-user.dto';
import * as bcrypt from 'bcrypt';
import { Role, User } from '../../generated/prisma';
import { UserResponseDto } from './userdtos/UserResponseDto';
import type { UserRepository } from './user.repository';

@Injectable()
export class UsersService {
  constructor(
    @Inject('UserRepository') private userRepository: UserRepository,
  ) {}

  async register(createUserDto: CreateUserDto): Promise<UserResponseDto> {
    const { username, password, email } = createUserDto;

    if (await this.userRepository.findByUsername(username)) {
      throw new ConflictException('Username already exists');
    }
    if (await this.userRepository.findByEmail(email)) {
      throw new ConflictException('Email already exists');
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = await this.userRepository.createUser({
      username,
      email,
      password: hashedPassword,
      role: Role.user,
    });

    return {
      id: newUser.id,
      username: newUser.username,
      email: newUser.email,
      role: newUser.role,
    };
  }
  async incrementEmailsSent(id: number): Promise<User | null> {
    const user = await this.userRepository.findById(id);
    if (!user) {
      return null;
    }
    const updatedUser = await this.userRepository.updateUser(id, {
      emailsSent: (user.emailsSent || 0) + 1,
      lastEmailDate: new Date(),
    });
    return updatedUser;
  }

  async findAll(): Promise<User[]> {
    return this.userRepository.findAllUsers();
  }

  async findOne(username: string): Promise<User | null> {
    return this.userRepository.findByUsername(username);
  }

  async findById(id: number): Promise<User | null> {
    return this.userRepository.findById(id);
  }

  async deleteUser(id: number): Promise<User> {
    return this.userRepository.deleteUser(id);
  }

  async deleteAllUsers(): Promise<void> {
    await this.userRepository.deleteAllUsers();
  }
}
