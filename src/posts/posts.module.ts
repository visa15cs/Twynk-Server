import { Module } from '@nestjs/common';
import { PostsController } from './posts.controller';
import { PostsService } from './posts.service';
import { MongooseModule } from '@nestjs/mongoose';
import { Post, PostSchema } from './post.schema';
import { AuthUser, AuthUserSchema } from 'src/auth/auth-user.schema';
import { NotificationGateway } from 'src/notification/notification.gateway';
import { NotificationService } from 'src/notification/notification.service';
import { NotificationModule } from 'src/notification/notification.module';

@Module({
  imports: [
    MongooseModule.forFeature([
      {
        name: Post.name,
        schema: PostSchema,
      },
      { name: AuthUser.name, schema: AuthUserSchema },
  ]),
  NotificationModule
  ],
  controllers: [PostsController],
  providers: [PostsService, NotificationService, NotificationGateway],
  exports: [MongooseModule]
})
export class PostsModule {}
