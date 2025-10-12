import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Schema as MongoosSchema } from 'mongoose';
import { AuthUser } from 'src/auth/auth-user.schema';
import { Post } from 'src/posts/post.schema';


@Schema({ timestamps: true })
export class Notification {
  @Prop({ type: MongoosSchema.Types.ObjectId, ref: AuthUser.name, required: true })
  recipient: MongoosSchema.Types.ObjectId;

  @Prop({ type: MongoosSchema.Types.ObjectId, ref: AuthUser.name, required: true })
  sender: MongoosSchema.Types.ObjectId;

  @Prop({ type: String, enum: ['like', 'comment', 'reply'], required: true })
  type: string;

  @Prop({ type: MongoosSchema.Types.ObjectId, ref: Post.name })
  post?: MongoosSchema.Types.ObjectId;

  @Prop({ default: false })
  isRead: boolean;
}

export const NotificationSchema = SchemaFactory.createForClass(Notification);

export type NotificationDocument = HydratedDocument<Notification>;