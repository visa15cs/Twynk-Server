import { Injectable, UnauthorizedException } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { InjectModel } from "@nestjs/mongoose";
import { PassportStrategy } from "@nestjs/passport";
import { Model } from "mongoose";
import { ExtractJwt, Strategy } from "passport-jwt";
import { AuthUser, AuthUserDocument } from "./auth-user.schema";
import { SessionModel } from "src/session/session.model";

@Injectable()
export class JWTStrategy extends PassportStrategy(Strategy) {
    constructor(configService: ConfigService, @InjectModel(AuthUser.name) private readonly authUserModel: Model<AuthUserDocument>) {
        super({
            jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
            secretOrKey: configService.get<string>('JWT_SECRET'),
        });
    }
    async validate(payload: any) {
        const user = await this.authUserModel.findById(payload.sub).exec();
        const session = await SessionModel.findOne({ sid: payload.sid });
        if (!session || session.expiresAt < new Date()) {
            throw new UnauthorizedException('Session expired or invalid');
        }
        if (!user) {
            throw new UnauthorizedException('User no longer exists');
        }
        return { userId: payload.sub, email: payload.email };
    }
}