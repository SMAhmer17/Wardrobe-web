import { Body, Controller, HttpCode, Post, Res } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { Throttle } from '@nestjs/throttler';
import type { Response } from 'express';
import { AuthService } from './auth.service.js';
import { LoginDto } from './dto/login.dto.js';
import { SESSION_COOKIE } from './constants.js';

@ApiTags('auth')
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @ApiOperation({
    summary: 'Log in as admin',
    description: 'Sets an httpOnly session cookie on success.',
  })
  // Stricter than the global default — this is a password-guessing target.
  @Throttle({ default: { limit: 5, ttl: 60000 } })
  @Post('login')
  @HttpCode(200)
  async login(
    @Body() dto: LoginDto,
    @Res({ passthrough: true }) res: Response,
  ) {
    const { accessToken, expiresIn } = await this.authService.login(
      dto.email,
      dto.password,
    );

    // No `Domain` set — host-only cookie, shared between the frontend and
    // backend as long as they run on the same hostname (see the plan's
    // auth-flow notes for the production domain requirement).
    res.cookie(SESSION_COOKIE, accessToken, {
      httpOnly: true,
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production',
      path: '/',
      maxAge: expiresIn * 1000,
    });

    return { ok: true };
  }

  @ApiOperation({ summary: 'Log out and clear the session cookie' })
  @Post('logout')
  @HttpCode(200)
  logout(@Res({ passthrough: true }) res: Response) {
    res.clearCookie(SESSION_COOKIE, { path: '/' });
    return { ok: true };
  }
}
