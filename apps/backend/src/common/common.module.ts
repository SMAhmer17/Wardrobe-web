import { Global, Module } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtModule } from '@nestjs/jwt';
import { ThrottlerModule } from '@nestjs/throttler';
import { TurnstileService } from './turnstile.service.js';

@Global()
@Module({
  imports: [
    JwtModule.registerAsync({
      useFactory: (config: ConfigService) => ({
        secret: config.getOrThrow<string>('JWT_SECRET'),
      }),
      inject: [ConfigService],
    }),
    // Generous default for every route; auth/login and orders/track override
    // this with a stricter limit since both are guessable-credential targets.
    ThrottlerModule.forRoot([{ ttl: 60000, limit: 60 }]),
  ],
  providers: [TurnstileService],
  exports: [JwtModule, ThrottlerModule, TurnstileService],
})
export class CommonModule {}
