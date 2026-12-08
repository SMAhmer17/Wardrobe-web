import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import type { Request, Response } from 'express';
import { MulterError } from 'multer';

// pg's DatabaseError is a real Error subclass, so most unhandled exceptions
// take the `instanceof Error` branch below. This object branch stays as a
// fallback for any non-Error value that gets thrown (stringifying those the
// normal way just gives "[object Object]").
function formatExceptionDetail(exception: unknown): string {
  if (exception instanceof Error) return exception.stack ?? exception.message;
  if (exception && typeof exception === 'object') {
    return JSON.stringify(exception);
  }
  return String(exception);
}

// Anything we deliberately throw as an HttpException (NotFoundException,
// UnauthorizedException, the ValidationPipe's BadRequestException, etc.) has
// an already-safe, curated message and passes through unchanged. Anything
// else — a raw Postgres error, a null-pointer, whatever — gets logged here
// with full detail and replaced with a generic message before it ever
// reaches the client, admin panel included.
@Catch()
export class AllExceptionsFilter implements ExceptionFilter {
  private readonly logger = new Logger('AllExceptionsFilter');

  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();

    if (exception instanceof HttpException) {
      const status = exception.getStatus();
      if (status >= 500) {
        this.logger.error(
          `${request.method} ${request.url} -> ${status}`,
          exception.stack,
        );
      }
      response.status(status).json(exception.getResponse());
      return;
    }

    if (exception instanceof MulterError) {
      response.status(HttpStatus.BAD_REQUEST).json({
        statusCode: HttpStatus.BAD_REQUEST,
        message:
          exception.code === 'LIMIT_FILE_SIZE'
            ? 'File is too large. Maximum size is 5MB.'
            : 'Could not process the uploaded file.',
      });
      return;
    }

    this.logger.error(
      `${request.method} ${request.url} -> unhandled exception`,
      formatExceptionDetail(exception),
    );

    response.status(HttpStatus.INTERNAL_SERVER_ERROR).json({
      statusCode: HttpStatus.INTERNAL_SERVER_ERROR,
      message: 'Something went wrong. Please try again.',
    });
  }
}
