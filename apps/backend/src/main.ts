import { Logger, ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import cookieParser from 'cookie-parser';
import helmet from 'helmet';
import type { NextFunction, Request, Response } from 'express';
import { AppModule } from './app.module.js';
import { AllExceptionsFilter } from './common/all-exceptions.filter.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const requestLogger = new Logger('HTTP');

  // CSP off: this is a JSON API, and the default policy breaks Swagger UI's
  // inline scripts at /docs. Every other header (frameguard, HSTS, nosniff,
  // referrer policy, etc.) stays on.
  app.use(helmet({ contentSecurityPolicy: false }));
  app.use(cookieParser());
  app.use((req: Request, res: Response, next: NextFunction) => {
    const start = Date.now();
    res.on('finish', () => {
      requestLogger.log(
        `${req.method} ${req.originalUrl} ${res.statusCode} ${Date.now() - start}ms`,
      );
    });
    next();
  });
  app.useGlobalPipes(new ValidationPipe({ whitelist: true }));
  app.useGlobalFilters(new AllExceptionsFilter());
  const webOrigins = (process.env.WEB_ORIGIN ?? 'http://localhost:3000')
    .split(',')
    .map((origin) => origin.trim());
  app.enableCors({
    origin: webOrigins,
    credentials: true,
  });

  const config = new DocumentBuilder()
    .setTitle('Wardrobe API')
    .setDescription(
      'Backend for the Wardrobe storefront and admin panel. Admin-only ' +
        'routes are protected by a session cookie set by POST /auth/login ' +
        '— log in once in the browser, then this page will send it along ' +
        'automatically ("Try it out" uses the same-origin cookie).',
    )
    .setVersion('1.0')
    .addCookieAuth('admin_session')
    .build();
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('docs', app, document);

  await app.listen(process.env.PORT ?? 4000);
  // Bounds how long any single connection can stay open end-to-end, so a
  // slow/stalled client can't tie up the server indefinitely.
  app.getHttpServer().setTimeout(30000);
}
await bootstrap();
