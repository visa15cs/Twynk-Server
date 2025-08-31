import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Schema as MongoosSchema } from 'mongoose';
import { AuthUser } from 'src/auth/auth-user.schema';

@Schema({ timestamps: true })
export class Post {
  @Prop({ required: true })
  text: string;
  @Prop({ default: 0 })
  likeCount: number;
  @Prop({ type: MongoosSchema.Types.ObjectId, ref: AuthUser.name })
  author: MongoosSchema.Types.ObjectId;
  @Prop({ default: 0 })
  repostCount: number;
  @Prop({ default: 0 })
         replyCount: number;
  @Prop({ default: false })
  liked?: boolean;
  @Prop({ default: false })
  reposted?: boolean;
  @Prop({ default: 0 })
  parentId?: string;
  @Prop()
  media?: string[];
}
export const PostSchema = SchemaFactory.createForClass(Post);
export type PostDocument = Post & Document;
