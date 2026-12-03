import { defineConfig } from 'vitest/config';

export default defineConfig(() => ({
  root: import.meta.dirname,
  cacheDir: '../../node_modules/.vite/apps/army-service',
  test: {
    name: '@trench-crusade/army-service',
    watch: false,
    globals: true,
    environment: 'node',
    include: ['{src,tests}/**/*.{test,spec}.{js,mjs,cjs,ts,mts,cts,jsx,tsx}'],
    passWithNoTests: true,
    reporters: ['default'],
    coverage: {
      reportsDirectory: './test-output/vitest/coverage',
      provider: 'v8' as const,
    },
    projects: [
      {
        test: {
          name: 'unit',
          include: ['src/**/*.spec.{js,mjs,cjs,ts,mts,cts,jsx,tsx}'],
          exclude: ['src/**/*.int.spec.{js,mjs,cjs,ts,mts,cts,jsx,tsx}'],
        },
      },
      {
        test: {
          name: 'integration',
          include: ['src/**/*.int.spec.{js,mjs,cjs,ts,mts,cts,jsx,tsx}'],
          testTimeout: 60_000,
          hookTimeout: 60_000,
          fileParallelism: false,
        },
      },
    ],
  },
}));
