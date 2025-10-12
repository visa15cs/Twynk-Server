import { Injectable } from '@nestjs/common';
import { Profile, ProfileDocument } from './profile.schema';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { AuthUser, AuthUserDocument } from 'src/auth/auth-user.schema';
import { join } from 'path';
import { unlink } from 'fs/promises';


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
        });

        return await this.profileModel.findById(newProfile._id).populate('user').exec();
    }

    async UpdateProfile(
        userId: string,
        param: Partial<Profile>,
        profilePicture?: Express.Multer.File,
        backgroundPicture?: Express.Multer.File,
    ): Promise<ProfileDocument> {
        const profile = await this.profileModel.findOne({ user: userId }).exec();
        if (!profile) {
            throw new Error(`Profile for User ID "${userId}" not found`);
        }

        // Update basic fields
        if (param.bio !== undefined) profile.bio = param.bio;
        if (param.location !== undefined) profile.location = param.location;
        if (param.website !== undefined) profile.website = param.website;
        if (param.dateOfBirth !== undefined) profile.dateOfBirth = param.dateOfBirth;

        // Update profile picture
        if (profilePicture && profilePicture.size > 0) {
            const newFilename = profilePicture.filename; // ✅ actual filename
            const newPath = `/static/avatars/${newFilename}`;

            // Delete old file if exists
            if (profile.profilePicture) {
                const oldFilename = profile.profilePicture.split('/').pop();
                const oldPath = join(process.cwd(), 'uploads/avatars', oldFilename || '');
                unlink(oldPath).catch(() => void 0);
            }

            profile.profilePicture = newPath;
        }

        // Update background picture
        if (backgroundPicture && backgroundPicture.size > 0) {
            const newFilename = backgroundPicture.filename; // ✅ actual filename
            const newPath = `/static/backgrounds/${newFilename}`;

            // Delete old file if exists
            if (profile.backgroundPicture) {
                const oldFilename = profile.backgroundPicture.split('/').pop();
                const oldPath = join(process.cwd(), 'uploads/backgrounds', oldFilename || '');
                unlink(oldPath).catch(() => void 0);
            }

            profile.backgroundPicture = newPath;
        }

        await profile.save();
        return this.profileModel.findById(profile._id).populate('user').exec();
    }

}
