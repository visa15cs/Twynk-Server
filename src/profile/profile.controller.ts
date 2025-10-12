import { Body, Controller, Get, Put, Req, UseGuards, UseInterceptors, UploadedFiles, UploadedFile } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { ProfileDocument } from './profile.schema';
import { ProfileService } from './profile.service';
import { AnyFilesInterceptor, FileFieldsInterceptor, FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname } from 'path';

@Controller('profile')
export class ProfileController {
    constructor(private readonly profileService: ProfileService) { }

    @UseGuards(AuthGuard('jwt'))
    @Get()
    async getProfileByUserId(@Req() req): Promise<ProfileDocument> {
        return this.profileService.getProfileByUserId(req.user.id);
    }

    @UseGuards(AuthGuard('jwt'))
    @Put()
    @UseInterceptors(AnyFilesInterceptor())
    async updateProfile(
        @Req() req,
        @Body() param: Partial<ProfileDocument>,
        @UploadedFiles() files: Express.Multer.File[],
    ) {
        const profilePicture = files.find(f => f.fieldname === 'profilePicture');
        const backgroundPicture = files.find(f => f.fieldname === 'backgroundPicture');
        return this.profileService.UpdateProfile(req.user.id, param, profilePicture, backgroundPicture);
    }
}
