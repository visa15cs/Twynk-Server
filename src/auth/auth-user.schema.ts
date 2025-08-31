import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema({timestamps:true})
export class AuthUser {
  @Prop({ required: true, unique: true })
  email: string;
  @Prop({ required: true, select: false })
  password: string;
  @Prop({ required: true, unique: true })
  username: string;
  @Prop({required: true})
  name: string;
}
export const AuthUserSchema = SchemaFactory.createForClass(AuthUser);
export type AuthUserDocument = AuthUser & Document;
