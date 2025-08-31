import { Controller, Get, Req, UseGuards } from '@nestjs/common';
import { ProfileService } from './profile.service';
import { AuthGuard } from '@nestjs/passport';
import { ProfileDocument } from './profile.schema';

@Controller('profile')
export class ProfileController {
    constructor(private readonly profileService: ProfileService) { }
    @UseGuards(AuthGuard('jwt'))
    @Get()
    async getProfileByUserId(@Req() req): Promise<ProfileDocument> {
        return this.profileService.getProfileByUserId(req.user.id);
    }
}
