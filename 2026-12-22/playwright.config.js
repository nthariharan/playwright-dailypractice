import { defineConfig, devices } from '@playwright/test';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const envPath = fileURLToPath(new URL('./.env', import.meta.url));
if (existsSync(envPath))
  process.loadEnvFile(envPath);

const shopAuthFile = fileURLToPath(new URL('./playwright/.auth/shop.json', import.meta.url));

export default defineConfig({
  testDir: './tests',
  timeout: 30_000,
  expect: {
    timeout: 10_000,
  },
  use: {
    trace: 'on',
  },
  projects: [
    {
      name: 'setup',
      testMatch: '**/shop/auth.setup.js',
    },
    {
      name: 'chromium',
      testIgnore: '**/shop/**',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'shop',
      testMatch: '**/shop/**/*.spec.js',
      dependencies: ['setup'],
      use: { ...devices['Desktop Chrome'], storageState: shopAuthFile },
    },
  ],
});
