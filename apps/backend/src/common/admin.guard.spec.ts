import { UnauthorizedException } from '@nestjs/common';
import type { ExecutionContext } from '@nestjs/common';
import type { JwtService } from '@nestjs/jwt';
import { AdminGuard } from './admin.guard.js';
import { SESSION_COOKIE } from '../auth/constants.js';

function makeContext(cookies: Record<string, string>) {
  return {
    switchToHttp: () => ({
      getRequest: () => ({ cookies }),
    }),
  } as unknown as ExecutionContext;
}

describe('AdminGuard', () => {
  it('throws UnauthorizedException when the cookie is missing', async () => {
    const jwt = { verifyAsync: vi.fn() } as unknown as JwtService;
    const guard = new AdminGuard(jwt);

    await expect(guard.canActivate(makeContext({}))).rejects.toThrow(
      UnauthorizedException,
    );
    expect(jwt.verifyAsync).not.toHaveBeenCalled();
  });

  it('throws UnauthorizedException when the JWT fails verification', async () => {
    const jwt = {
      verifyAsync: vi.fn().mockRejectedValue(new Error('invalid')),
    } as unknown as JwtService;
    const guard = new AdminGuard(jwt);

    await expect(
      guard.canActivate(makeContext({ [SESSION_COOKIE]: 'bad.token' })),
    ).rejects.toThrow(UnauthorizedException);
  });

  it('allows the request through when the JWT verifies', async () => {
    const jwt = {
      verifyAsync: vi.fn().mockResolvedValue({ sub: 'admin@wardrobe.example' }),
    } as unknown as JwtService;
    const guard = new AdminGuard(jwt);

    const result = await guard.canActivate(
      makeContext({ [SESSION_COOKIE]: 'good.token' }),
    );

    expect(result).toBe(true);
    expect(jwt.verifyAsync).toHaveBeenCalledWith('good.token');
  });
});
