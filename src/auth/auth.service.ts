import { Injectable, NotFoundException, UnauthorizedException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { AuthUser, AuthUserDocument } from './auth-user.schema';
import { Model } from 'mongoose';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
import { v4 as uuidv4 } from 'uuid';
import * as jwt from 'jsonwebtoken';
import { JwtPayload } from 'jsonwebtoken';
import { SessionModel } from 'src/session/session.model';

@Injectable()
export class AuthService {
  constructor(
    @InjectModel(AuthUser.name)
    private readonly authUserModel: Model<AuthUserDocument>,
    private readonly jwtService: JwtService,
  ) { }
  async createUser(data: AuthUser): Promise<{ authToken: string; user: { id: string } }> {
    const password = await bcrypt.hash(data.password, 10);
    const newUser = new this.authUserModel({
      email: data.email,
      password,
      name: data.name,
      username: data.username.toLowerCase(),
    });
    const savedUser = await newUser.save();
    const authToken = await this.issueToken(savedUser._id);
    return {
      authToken,
      user: { id: savedUser._id as string },
    };
  }
  async loginUser(data: Partial<AuthUser>) {
    const identifier = (data.email ?? data.username)?.trim().toLowerCase();
    const user = await this.authUserModel
      .findOne({
        $or: [{ email: identifier }, { username: identifier }],
      })
      .select('+password')
      .exec();
    if (!user || !user.password) {
      throw new NotFoundException(`User with email or username "${identifier}" not found`);
    }
    const isPasswordValid = await bcrypt.compare(data.password, user.password);
    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid password');
    }
    const authToken = await this.issueToken(user._id);
    return {
      authToken,
      user: {
        id: user._id,
        email: user.email,
        username: user.username,
      },
    };
  }
  async findUserByEmail(email: string): Promise<AuthUser | null> {
    return this.authUserModel.findOne({ email }).exec();
  }
  async issueToken(userId): Promise<string> {
    const sid = uuidv4();
    const token = this.jwtService.sign({
      sid,
      sub: userId.toString(),
    });
    await SessionModel.create({
      sid,
      userId,
      expiresAt: new Date(Date.now() + 60 * 60 * 100000), // 1 hour
    });
    return token;
  }
  async logout(token: string): Promise<{ success: boolean }> {
    let decoded: JwtPayload & { sid: string };
    try {
      decoded = jwt.verify(token, process.env.JWT_SECRET) as JwtPayload & { sid: string };
       
    } catch (err) {
      throw new UnauthorizedException('Invalid or expired token');
    }
    const sid = decoded.sid;
    const result = await SessionModel.deleteOne({ sid });
    if (result.deletedCount === 0) {
      throw new NotFoundException(`Session with sid "${sid}" not found`);
    }
    console.log(`Session revoked: ${sid}`);
    return { success: true };
  }
}
