import { User } from '../../generated/prisma';

export interface UserRepository {
  findById(id: number): Promise<User | null>;
  findByUsername(username: string): Promise<User | null>;
  createUser(data: Partial<User>): Promise<User>;
  updateUser(id: number, data: Partial<User>): Promise<User>;
  deleteUser(id: number): Promise<User>;
  findAllUsers(): Promise<User[]>;
  deleteAllUsers(): Promise<void>;
  findByEmail(email: string): Promise<User | null>;
}
