import { defineConfig } from 'vitest/config';

// src/components links to ../common/src/components, which has no node_modules of its own.
export default defineConfig({
  resolve: { preserveSymlinks: true },
  test: { include: ['src/components/**/*.test.mjs', 'scripts/**/*.test.mjs'] },
});
