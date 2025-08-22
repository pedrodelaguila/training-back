// src/users/users.controller.ts
import {
  Body,
  Controller,
  Post,
  HttpCode,
  HttpStatus,
  Delete,
} from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './userdtos/create-user.dto';
import { UserResponseDto } from './userdtos/UserResponseDto';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post('register')
  @HttpCode(HttpStatus.CREATED)
  async register(
    @Body() createUserDto: CreateUserDto,
  ): Promise<UserResponseDto> {
    // Esta ruta es pública y siempre crea un usuario con el rol USER
    return this.usersService.register(createUserDto);
  }

  @Delete('delete')
  @HttpCode(HttpStatus.OK)
  async deleteUser(@Body('id') id: number): Promise<{ message: string }> {
    // Esta ruta es pública y permite eliminar un usuario por su ID
    const user = await this.usersService.findById(id);
    if (!user) {
      return { message: 'User not found' };
    }

    await this.usersService.deleteUser(id);
    return { message: 'User deleted successfully' };
  }
  @Delete('delete/all')
  @HttpCode(HttpStatus.OK)
  async deleteAllUsers(): Promise<{ message: string }> {
    // Esta ruta es pública y permite eliminar todos los usuarios
    await this.usersService.deleteAllUsers();
    return { message: 'All users deleted successfully' };
  }
}
