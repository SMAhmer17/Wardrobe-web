import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import type { Request } from 'express';
import { SESSION_COOKIE } from '../auth/constants.js';

@Injectable()
export class AdminGuard implements CanActivate {
  constructor(private readonly jwt: JwtService) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest<Request>();
    const token: string | undefined = request.cookies?.[SESSION_COOKIE];
    if (!token) throw new UnauthorizedException('Not logged in.');

    try {
      await this.jwt.verifyAsync(token);
    } catch {
      throw new UnauthorizedException('Session expired.');
    }

    return true;
  }
}
