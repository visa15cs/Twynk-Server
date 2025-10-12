import { Controller, Get, Put, Param, Req, UseGuards } from '@nestjs/common';
import { NotificationService } from './notification.service';
import { AuthGuard } from '@nestjs/passport/dist/auth.guard';

@Controller('notifications')
export class NotificationController {
  constructor(private readonly notificationService: NotificationService) { }

    @UseGuards(AuthGuard('jwt'))
  @Get()
  async getNotifications(@Req() req) {
    const userId = req.user.id.toString();
    return this.notificationService.getNotifications(userId);
  }

  // 🔹 Mark a specific notification as read
  @Put(':id/read')
  async markAsRead(@Param('id') id: string) {
    await this.notificationService.markAsRead(id);
    return { success: true };
  }
}