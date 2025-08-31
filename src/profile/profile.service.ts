import { Injectable } from '@nestjs/common';
import { Profile, ProfileDocument } from './profile.schema';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { AuthUser, AuthUserDocument } from 'src/auth/auth-user.schema';

@Injectable()
export class ProfileService {
    constructor(
        @InjectModel(AuthUser.name) private readonly authUserModel: Model<AuthUserDocument>,
        @InjectModel(Profile.name) private readonly profileModel: Model<ProfileDocument>,
    ) { }

    async getProfileByUserId(userId: string): Promise<ProfileDocument> {
        const profile = await this.profileModel.findOne({ user: userId }).populate('user').exec();
        if (profile) return profile;

        const user = await this.authUserModel.findById(userId).exec();
        if (!user) {
            throw new Error(`User with ID "${userId}" not found`);
        }

        const newProfile = await this.profileModel.create({
            user: user._id,
            bio: '',
            profilePicture: '',
        });

        return await this.profileModel.findById(newProfile._id).populate('user').exec();
    }
}
