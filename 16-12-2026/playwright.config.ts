import { existsSync } from 'node:fs';
import { defineConfig } from '@playwright/test';

if (existsSync('.env')) {
  process.loadEnvFile('.env');
}

export default defineConfig({
  testDir: './tests',
  expect: {
    timeout: 5_000,
  },
  timeout: 30_000,
  use: {
    browserName: 'chromium',
    launchOptions: {
      headless: false,
    },
    trace: 'on',
    screenshot: 'on',
  },
});
