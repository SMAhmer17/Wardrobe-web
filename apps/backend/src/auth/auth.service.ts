import { Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import bcrypt from 'bcryptjs';

const SESSION_DURATION_SECONDS = 60 * 60 * 24 * 7; // 7 days

@Injectable()
export class AuthService {
  constructor(
    private readonly jwt: JwtService,
    private readonly config: ConfigService,
  ) {}

  async login(email: string, password: string) {
    const adminEmail = this.config.getOrThrow<string>('ADMIN_EMAIL');
    const adminPasswordHash = this.config.getOrThrow<string>(
      'ADMIN_PASSWORD_HASH',
    );

    const matchesEmail = email.toLowerCase() === adminEmail.toLowerCase();
    const matchesPassword = await bcrypt.compare(password, adminPasswordHash);
    if (!matchesEmail || !matchesPassword) {
      throw new UnauthorizedException('Invalid email or password.');
    }

    const accessToken = await this.jwt.signAsync(
      { sub: adminEmail, role: 'admin' },
      { expiresIn: SESSION_DURATION_SECONDS },
    );

    return { accessToken, expiresIn: SESSION_DURATION_SECONDS };
  }
}
