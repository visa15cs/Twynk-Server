import { Module } from '@nestjs/common';
import { UserPostsService } from './user-posts.service';
import { UserPostsController } from './user-posts.controller';
import { AuthModule } from 'src/auth/auth.module';
import { PostsModule } from 'src/posts/posts.module';

@Module({
  controllers: [UserPostsController],
  providers: [UserPostsService],
  imports: [AuthModule, PostsModule],
})
export class UserPostsModule {}
