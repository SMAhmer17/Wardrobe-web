import { Injectable, OnModuleDestroy } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Pool, type QueryResultRow } from 'pg';

@Injectable()
export class DatabaseService implements OnModuleDestroy {
  private readonly pool: Pool;

  constructor(config: ConfigService) {
    this.pool = new Pool({
      connectionString: config.getOrThrow<string>('DATABASE_URL'),
      // Railway's public proxy URL doesn't always chain to Node's default CA
      // bundle; internal/local connections don't need TLS at all.
      ssl:
        config.get('NODE_ENV') === 'production'
          ? { rejectUnauthorized: false }
          : undefined,
      connectionTimeoutMillis: 5000,
      idleTimeoutMillis: 30000,
      // Server-side: kills any single query running past this, so a runaway
      // query can't hold a connection (and a request) open indefinitely.
      statement_timeout: 10000,
    });
  }

  query<T extends QueryResultRow = QueryResultRow>(
    text: string,
    params?: unknown[],
  ) {
    return this.pool.query<T>(text, params);
  }

  onModuleDestroy() {
    return this.pool.end();
  }
}
