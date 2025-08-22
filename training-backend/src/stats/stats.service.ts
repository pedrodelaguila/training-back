import { UsersService } from '../users/users.service';
import { Injectable } from '@nestjs/common';
import { StatsResponseDto } from './statsdto/stats.response.dto';
import { UserStatsResponseDto } from './statsdto/user.stats.response.dto';

@Injectable()
export class StatsService {
  constructor(private readonly usersService: UsersService) {}

  async getAllUsersStats(): Promise<StatsResponseDto[]> {
    // Aquí iría la lógica para obtener las estadísticas
    // Por ejemplo, usando el usersService para obtener todos los usuarios
    const allUsers = await this.usersService.findAll();

    // Luego, procesarías la información de cada usuario
    const stats = allUsers.map((user) => {
      return {
        username: user.username,
        emailsSent: user.emailsSent,
      };
    });

    // Y finalmente, filtrarías a los que no tienen emails enviados
    return stats.filter((stat) => stat.emailsSent > 0);
  }

  async getUserStatsById(id: number): Promise<UserStatsResponseDto | null> {
    const user = await this.usersService.findById(id);
    if (!user) {
      return null;
    }
    return {
      username: user.username,
      emailsSent: user.emailsSent || 0,
      lastEmailDate: user.lastEmailDate ? new Date(user.lastEmailDate) : null,
    };
  }
}
