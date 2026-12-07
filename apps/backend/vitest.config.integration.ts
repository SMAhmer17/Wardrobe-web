import { defineConfig } from 'vitest/config';
import tsconfigPaths from 'vite-tsconfig-paths';

export default defineConfig({
  plugins: [tsconfigPaths()],
  test: {
    globals: true,
    root: './',
    include: ['**/*.integration-spec.ts'],
    setupFiles: ['./test/vitest.setup.ts'],
    // place_order()'s unique-id generation races on a shared DB; run
    // integration test files one at a time rather than in parallel.
    fileParallelism: false,
  },
});
