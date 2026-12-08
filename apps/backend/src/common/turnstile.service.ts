import { BadRequestException, Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

// Cloudflare's publicly documented dummy secret keys for local/CI testing —
// https://developers.cloudflare.com/turnstile/troubleshooting/testing/
// These never hit the network: the outcome is defined by the key itself, so
// using them is hermetic (works offline, no real Cloudflare account needed).
const ALWAYS_PASSES_SECRET = '1x0000000000000000000000000000000AA';
const ALWAYS_FAILS_SECRET = '2x0000000000000000000000000000000AA';

@Injectable()
export class TurnstileService {
  constructor(private readonly config: ConfigService) {}

  async verify(token: string | undefined, remoteIp?: string): Promise<void> {
    if (!token) {
      throw new BadRequestException('Verification failed. Please try again.');
    }

    const secret = this.config.getOrThrow<string>('TURNSTILE_SECRET_KEY');

    if (secret === ALWAYS_PASSES_SECRET) return;
    if (secret === ALWAYS_FAILS_SECRET) {
      throw new BadRequestException('Verification failed. Please try again.');
    }

    const body = new URLSearchParams({ secret, response: token });
    if (remoteIp) body.set('remoteip', remoteIp);

    const res = await fetch(
      'https://challenges.cloudflare.com/turnstile/v0/siteverify',
      { method: 'POST', body, signal: AbortSignal.timeout(5000) },
    );
    const data = (await res.json()) as { success: boolean };

    if (!data.success) {
      throw new BadRequestException('Verification failed. Please try again.');
    }
  }
}
