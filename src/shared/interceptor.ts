import {
    Injectable,
    NestInterceptor,
    ExecutionContext,
    CallHandler,
    UnauthorizedException,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import * as jwt from 'jsonwebtoken';
import { SessionModel } from 'src/session/session.model';

@Injectable()
export class TokenExpiryInterceptor implements NestInterceptor {
    async intercept(context: ExecutionContext, next: CallHandler): Promise<Observable<any>> {
        const req = context.switchToHttp().getRequest();
        const path = req.url;
        if (path.startsWith('/api/auth')) {
            return next.handle();
        }
        const authHeader = req.headers['authorization'];
        if (!authHeader?.startsWith('Bearer ')) {
            throw new UnauthorizedException('Missing or invalid token');
        }
        const token = authHeader.split(' ')[1];
        let decoded: any;
        try {
            decoded = jwt.verify(token, process.env.JWT_SECRET);
        } catch (err) {
            throw new UnauthorizedException('Token verification failed');
        }
        const session = await SessionModel.findOne({ sid: decoded.sid });
        if (!session) throw new UnauthorizedException('Session not found');
        const now = Date.now();
        const timeLeft = session.expiresAt.getTime() - now;
        // Extend expiry if less than 15 mins left
        if (timeLeft < 15 * 60 * 1000) {
            session.expiresAt = new Date(now + 60 * 60 * 1000);
            await session.save();
        }
        req.user = { id: session.userId };
        return next.handle();
    }
}