import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Schema as MongooseSchema } from "mongoose";
import { AuthUser } from "src/auth/auth-user.schema";

@Schema({timestamps:true})
export class Profile {
    @Prop()
    bio: string;
    @Prop({ default: '' })
    profilePicture: string;
    @Prop({ type: MongooseSchema.Types.ObjectId, ref: AuthUser.name })
    user: MongooseSchema.Types.ObjectId;
}
export const ProfileSchema = SchemaFactory.createForClass(Profile);
export type ProfileDocument = Profile & Document;