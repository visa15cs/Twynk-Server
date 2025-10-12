import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { NotificationService } from './notification.service';
import { NotificationGateway } from './notification.gateway';
import { Notification, NotificationSchema } from './notification.schema';
import { Post, PostSchema } from 'src/posts/post.schema';
import { NotificationController } from './notificatio.controller';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Notification.name, schema: NotificationSchema },
      { name: Post.name, schema: PostSchema },
    ]),
  ],
  providers: [NotificationGateway, NotificationService],
  exports: [NotificationService, MongooseModule],
  controllers: [NotificationController],
})
export class NotificationModule {}
