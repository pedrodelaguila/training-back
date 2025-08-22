import { Injectable } from '@nestjs/common';
import SendGrid from '@sendgrid/mail';
import { EmailServiceProvider } from './email.service.provider';

@Injectable()
export class SendgridEmailService implements EmailServiceProvider {
  constructor() {
    const apiKey = process.env.SENDGRID_API_KEY;
    if (!apiKey) {
      throw new Error('SENDGRID_API_KEY is not defined');
    }
    SendGrid.setApiKey(apiKey);
  }

  async sendEmail(
    to: string,
    subject: string,
    text: string,
    html: string,
  ): Promise<void> {
    const from = process.env.SENDGRID_VERIFIED_EMAIL;
    if (!from) {
      throw new Error('SENDGRID_VERIFIED_EMAIL is not defined');
    }
    const msg = {
      to,
      from,
      subject,
      text,
      html,
    };
    await SendGrid.send(msg);
  }
}
