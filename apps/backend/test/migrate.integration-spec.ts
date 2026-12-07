import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import path from 'node:path';

const execFileAsync = promisify(execFile);
const scriptPath = path.resolve(import.meta.dirname, '../scripts/migrate.js');

describe('scripts/migrate.js (integration)', () => {
  it('is idempotent: a second run applies zero migrations', async () => {
    await execFileAsync('node', [scriptPath], { env: process.env });
    const { stdout } = await execFileAsync('node', [scriptPath], {
      env: process.env,
    });

    expect(stdout).toContain('No pending migrations.');
  });
});
