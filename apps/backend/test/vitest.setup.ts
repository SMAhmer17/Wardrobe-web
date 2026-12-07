import path from 'node:path';

// Loads committed placeholder env vars before the Nest app boots, so e2e/
// integration tests don't depend on a developer's local, gitignored .env.
// dotenv-style loading, no extra dependency needed (Node 20.12+/21.7+).
process.loadEnvFile(path.resolve(import.meta.dirname, '.env.test'));
