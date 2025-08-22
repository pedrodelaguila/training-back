import { BadRequestException } from '@nestjs/common';
import { EmailService } from '../src/email/email.service';

const mockUser = { id: 1, username: 'test' };
const mockStatsService = {
  getUserStatsById: jest.fn(),
};
const mockUsersService = {
  incrementEmailsSent: jest.fn(),
};
const mockSendgridProvider = {
  sendEmail: jest.fn(),
};

describe('EmailService', () => {
  let service: EmailService;

  beforeEach(() => {
    service = new EmailService(
      mockUsersService as any,
      mockStatsService as any,
      mockSendgridProvider as any,
    );
  });

  it('should send email if under limit', async () => {
    mockStatsService.getUserStatsById.mockResolvedValue({
      emailsSent: 10,
      lastEmailDate: new Date(),
    });
    await service.sendEmail(
      mockUser as any,
      'to@mail.com',
      'sub',
      'txt',
      '<b>html</b>',
    );
    expect(mockSendgridProvider.sendEmail).toHaveBeenCalled();
    expect(mockUsersService.incrementEmailsSent).toHaveBeenCalled();
  });

  it('should throw if over daily limit', async () => {
    mockStatsService.getUserStatsById.mockResolvedValue({
      emailsSent: 1000,
      lastEmailDate: new Date(),
    });
    await expect(
      service.sendEmail(
        mockUser as any,
        'to@mail.com',
        'sub',
        'txt',
        '<b>html</b>',
      ),
    ).rejects.toThrow(BadRequestException);
  });

  it('should throw if required fields are missing', async () => {
    await expect(
      service.sendEmail(mockUser as any, '', '', '', ''),
    ).rejects.toThrow(BadRequestException);
  });
});
