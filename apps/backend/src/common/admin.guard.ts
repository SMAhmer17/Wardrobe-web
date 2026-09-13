import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import type { Request } from 'express';
import { SupabaseService } from '../supabase/supabase.service.js';
import { SESSION_COOKIE } from '../auth/constants.js';

@Injectable()
export class AdminGuard implements CanActivate {
  constructor(private readonly supabase: SupabaseService) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest<Request>();
    const token: string | undefined = request.cookies?.[SESSION_COOKIE];
    if (!token) throw new UnauthorizedException('Not logged in.');

    const client = this.supabase.getClientForToken(token);
    const { data, error } = await client.auth.getUser();
    if (error || !data.user) {
      throw new UnauthorizedException('Session expired.');
    }

    request.supabase = client;
    return true;
  }
}
