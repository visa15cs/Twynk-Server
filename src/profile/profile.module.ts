import { Module } from '@nestjs/common';
import { ProfileController } from './profile.controller';
import { ProfileService } from './profile.service';
import { MongooseModule } from '@nestjs/mongoose';
import { AuthUser, AuthUserSchema } from 'src/auth/auth-user.schema';
import { Profile, ProfileSchema } from './profile.schema';
import { MulterModule } from '@nestjs/platform-express/multer/multer.module';
import { diskStorage } from 'multer';
import { extname } from 'path';
import { multerConfig } from 'src/shared/multer.config';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: AuthUser.name, schema: AuthUserSchema },
      { name: Profile.name, schema: ProfileSchema }
    ]),
    MulterModule.register(multerConfig),
  ],
  controllers: [ProfileController],
  providers: [ProfileService]
})
export class ProfileModule { }
