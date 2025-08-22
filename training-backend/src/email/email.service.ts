import { UsersService } from '../users/users.service';
import { StatsService } from '../stats/stats.service';
import SendGrid from '@sendgrid/mail';
import { User } from '../../generated/prisma';
import { UserStatsResponseDto } from '../stats/statsdto/user.stats.response.dto';
import { BadRequestException, Injectable } from '@nestjs/common';
import { EmailServiceProvider } from './email.service.provider';
import { SendgridEmailService } from './sendgrid.email.service';

@Injectable()
export class EmailService {
  private providers: EmailServiceProvider[] = [];
  constructor(
    private userService: UsersService,
    private readonly statsService: StatsService,
    private readonly sendgridProvider: SendgridEmailService,
  ) {
    this.providers = [this.sendgridProvider]; // agrega el proveedor a la lista
    const apiKey = process.env.SENDGRID_API_KEY;
    if (!apiKey) {
      throw new Error('SENDGRID_API_KEY is not defined');
    }
    SendGrid.setApiKey(apiKey);
  }

  async sendEmail(
    user: User,
    to: string,
    subject: string,
    text: string,
    html: string,
  ): Promise<void> {
    if (!to || !subject || !text) {
      throw new BadRequestException('To, subject, and text are required.');
    }
    await this.userSenderChecks(user);
    for (const provider of this.providers) {
      await provider.sendEmail(to, subject, text, html);
    }
  }

  private async userSenderChecks(user: User): Promise<void> {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (!user.id) {
      throw new BadRequestException('User id is required.');
    }
    const userStats: UserStatsResponseDto | null =
      await this.statsService.getUserStatsById(user.id);
    if (!userStats) {
      throw new BadRequestException('User stats not found.');
    }

    let currentEmailsSent = userStats?.emailsSent || 0;
    let lastEmailDate: Date | null = null;
    if (userStats?.lastEmailDate) {
      const parsedDate = new Date(userStats.lastEmailDate);
      if (!isNaN(parsedDate.getTime())) {
        lastEmailDate = parsedDate;
      }
    }
    if (
      lastEmailDate instanceof Date &&
      lastEmailDate.setHours(0, 0, 0, 0) < today.getTime()
    ) {
      currentEmailsSent = 0;
    }
    if (currentEmailsSent >= 1000) {
      throw new BadRequestException(
        'User has exceeded the daily email limit of 1000.',
      );
    }
    await this.userService.incrementEmailsSent(user.id);
  }
}
