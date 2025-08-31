import { Module } from '@nestjs/common';
import { PostsController } from './posts.controller';
import { PostsService } from './posts.service';
import { MongooseModule } from '@nestjs/mongoose';
import { Post, PostSchema } from './post.schema';
import { AuthUser, AuthUserSchema } from 'src/auth/auth-user.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      {
        name: Post.name,
        schema: PostSchema,
      },
      { name: AuthUser.name, schema: AuthUserSchema },
  ])
  ],
  controllers: [PostsController],
  providers: [PostsService],
  exports: [MongooseModule]
})
export class PostsModule {}
