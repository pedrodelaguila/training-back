// email.service.ts

export interface EmailServiceProvider {
  sendEmail(
    to: string,
    subject: string,
    text: string,
    html: string,
  ): Promise<void>;
}
