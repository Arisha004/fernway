import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests/playwright',
  workers: 1,
  timeout: 30_000,
  use: {
    baseURL: process.env.STAGING_BASE_URL || 'http://localhost:8040',
    browserName: 'chromium',
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
  },
});
