import { BadRequestException } from '@nestjs/common';
import { TurnstileService } from './turnstile.service.js';
import type { ConfigService } from '@nestjs/config';

describe('TurnstileService', () => {
  function makeConfig(secret: string) {
    return {
      getOrThrow: vi.fn(() => secret),
    } as unknown as ConfigService;
  }

  it('throws when no token is provided', async () => {
    const service = new TurnstileService(makeConfig('1x0000000000000000000000000000000AA'));
    await expect(service.verify(undefined)).rejects.toThrow(BadRequestException);
  });

  it('resolves without a network call when using the "always passes" test secret', async () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch');
    const service = new TurnstileService(makeConfig('1x0000000000000000000000000000000AA'));

    await expect(service.verify('any-token')).resolves.toBeUndefined();
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it('throws without a network call when using the "always fails" test secret', async () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch');
    const service = new TurnstileService(makeConfig('2x0000000000000000000000000000000AA'));

    await expect(service.verify('any-token')).rejects.toThrow(BadRequestException);
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it('calls the siteverify endpoint for a real secret and succeeds on success:true', async () => {
    const fetchSpy = vi
      .spyOn(globalThis, 'fetch')
      .mockResolvedValue({ json: async () => ({ success: true }) } as Response);
    const service = new TurnstileService(makeConfig('real-secret'));

    await expect(service.verify('token-from-widget', '1.2.3.4')).resolves.toBeUndefined();
    expect(fetchSpy).toHaveBeenCalledWith(
      'https://challenges.cloudflare.com/turnstile/v0/siteverify',
      expect.objectContaining({ method: 'POST' }),
    );
  });

  it('throws when the siteverify endpoint reports success:false', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      json: async () => ({ success: false }),
    } as Response);
    const service = new TurnstileService(makeConfig('real-secret'));

    await expect(service.verify('bad-token')).rejects.toThrow(BadRequestException);
  });
});
