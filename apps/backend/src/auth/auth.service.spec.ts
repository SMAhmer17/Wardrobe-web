import { UnauthorizedException } from '@nestjs/common';
import bcrypt from 'bcryptjs';
import { AuthService } from './auth.service.js';
import type { JwtService } from '@nestjs/jwt';
import type { ConfigService } from '@nestjs/config';

describe('AuthService', () => {
  const adminEmail = 'admin@wardrobe.example';
  const adminPasswordHash = bcrypt.hashSync('correct-password', 10);

  function makeConfig() {
    return {
      getOrThrow: vi.fn((key: string) => {
        if (key === 'ADMIN_EMAIL') return adminEmail;
        if (key === 'ADMIN_PASSWORD_HASH') return adminPasswordHash;
        throw new Error(`Unexpected config key: ${key}`);
      }),
    } as unknown as ConfigService;
  }

  it('throws UnauthorizedException on wrong password', async () => {
    const jwt = { signAsync: vi.fn() } as unknown as JwtService;
    const service = new AuthService(jwt, makeConfig());

    await expect(
      service.login(adminEmail, 'wrong-password'),
    ).rejects.toThrow(UnauthorizedException);
    expect(jwt.signAsync).not.toHaveBeenCalled();
  });

  it('throws UnauthorizedException on wrong email', async () => {
    const jwt = { signAsync: vi.fn() } as unknown as JwtService;
    const service = new AuthService(jwt, makeConfig());

    await expect(
      service.login('someone-else@example.com', 'correct-password'),
    ).rejects.toThrow(UnauthorizedException);
  });

  it('signs a JWT with a 7-day expiry on correct credentials', async () => {
    const jwt = {
      signAsync: vi.fn().mockResolvedValue('signed.jwt.token'),
    } as unknown as JwtService;
    const service = new AuthService(jwt, makeConfig());

    const result = await service.login(adminEmail, 'correct-password');

    expect(jwt.signAsync).toHaveBeenCalledWith(
      { sub: adminEmail, role: 'admin' },
      { expiresIn: 60 * 60 * 24 * 7 },
    );
    expect(result).toEqual({
      accessToken: 'signed.jwt.token',
      expiresIn: 60 * 60 * 24 * 7,
    });
  });

  it('login email comparison is case-insensitive', async () => {
    const jwt = {
      signAsync: vi.fn().mockResolvedValue('signed.jwt.token'),
    } as unknown as JwtService;
    const service = new AuthService(jwt, makeConfig());

    await expect(
      service.login('ADMIN@WARDROBE.EXAMPLE', 'correct-password'),
    ).resolves.toBeDefined();
  });
});
