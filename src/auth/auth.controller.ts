import { Body, Controller, Get, Post, Req, UnauthorizedException } from '@nestjs/common';
import { AuthUser } from './auth-user.schema';
import { LoginUserDto, RegisterUserDto } from './auth.dto';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
    constructor(private readonly authService: AuthService) { }
    @Post('signup')
    async createUser(@Body() userData: RegisterUserDto) {
        return this.authService.createUser(userData);
    }
    @Post('login')
    async loginUser(@Body() userData: LoginUserDto) {
        return this.authService.loginUser(userData);
    }
    @Get('user')
    async findUserByEmail(@Body('email') email: string): Promise<AuthUser | null> {
        return this.authService.findUserByEmail(email);
    }
    @Post('logout')
    logoutSystem(@Req() req) {
        const authHeader = req.headers['authorization'];
        const token = authHeader?.startsWith('Bearer ') ? authHeader.split(' ')[1] : null;
        if (!token) {
            throw new UnauthorizedException('Authorization token not provided');
        }
        return this.authService.logout(token);
    }
}
