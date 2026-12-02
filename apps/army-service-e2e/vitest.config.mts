import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    name: '@trench-crusade/army-service-e2e',
    globals: true,
    environment: 'node',
    include: ['src/**/*.spec.ts'],
  },
});
