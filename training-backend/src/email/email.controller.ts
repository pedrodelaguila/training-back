import {
  Controller,
  HttpCode,
  HttpStatus,
  Post,
  UseGuards,
  Req,
  Body,
} from '@nestjs/common';
import { EmailDto } from './emaildto/email.dto';
import { EmailService } from './email.service';
import { AuthGuard } from '@nestjs/passport';
import type { Request } from 'express';
import { User } from '../../generated/prisma';

@Controller('email')
export class EmailController {
  constructor(private readonly emailService: EmailService) {}

  @Post('send')
  @UseGuards(AuthGuard('jwt'))
  @HttpCode(HttpStatus.OK)
  async sendEmail(
    @Req() req: Request & { user: User },
    @Body() emailDto: EmailDto,
  ): Promise<{ message: string }> {
    const user = req.user;
    await this.emailService.sendEmail(
      user,
      emailDto.to,
      emailDto.subject,
      emailDto.text,
      emailDto.html,
    );
    return { message: 'Email sent successfully' };
  }
}
