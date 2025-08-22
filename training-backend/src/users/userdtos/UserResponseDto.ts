// src/users/userdtos/UserResponseDto.ts
import { IsString, IsNotEmpty } from 'class-validator';
import { Role } from '../../../generated/prisma';

export class UserResponseDto {
  @IsString()
  @IsNotEmpty()
  id: number;

  @IsString()
  @IsNotEmpty()
  username: string;

  @IsNotEmpty()
  role: Role;

  @IsString()
  @IsNotEmpty()
  email: string;
}
