import { WebSocketGateway, WebSocketServer, OnGatewayConnection } from '@nestjs/websockets';
import { Inject, forwardRef } from '@nestjs/common';
import { Server, Socket } from 'socket.io';
import { NotificationService } from './notification.service';

@WebSocketGateway({ cors: true })
export class NotificationGateway implements OnGatewayConnection {
  @WebSocketServer()
  server: Server;

  constructor(
    @Inject(forwardRef(() => NotificationService))
    private readonly notificationService: NotificationService,
  ) {}

  // client connect hone par userId room join karwana
  handleConnection(client: Socket) {
    const userId = client.handshake.auth?.token;
    if (userId) {
      client.join(userId);
    }
  }

  // particular user ko emit karne ka helper
  sendNotification(userId: string, payload: any) {
    this.server.to(userId).emit('notification', payload);
    console.log(`Notification sent to user ${userId}:`, payload);
  }
}
