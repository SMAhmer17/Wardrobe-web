import { DatabaseService } from '../src/database/database.service.js';
import type { ConfigService } from '@nestjs/config';

// Minimal ConfigService stand-in reading straight from process.env (already
// populated from test/.env.test by vitest.setup.ts) — avoids booting a full
// Nest DI container just to get a DatabaseService for integration tests.
const fakeConfig = {
  getOrThrow: (key: string) => {
    const value = process.env[key];
    if (!value) throw new Error(`Missing env var ${key}`);
    return value;
  },
  get: (key: string) => process.env[key],
} as unknown as ConfigService;

export function createTestDb() {
  return new DatabaseService(fakeConfig);
}
