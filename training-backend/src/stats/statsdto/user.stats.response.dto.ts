// src/stats/statsdto/stats.response.dto.ts
export class UserStatsResponseDto {
  username: string;
  emailsSent: number;
  lastEmailDate: Date | null;
}
