import { defineConfig, devices } from '@playwright/test';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const implementationRoot = dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  testDir: './e2e',
  fullyParallel: false,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 1 : 0,
  reporter: 'list',
  use: {
    baseURL: 'http://127.0.0.1:4200',
    trace: 'retain-on-failure',
    ...devices['Desktop Chrome']
  },
  webServer: [
    {
      command: 'mvn.cmd spring-boot:run',
      cwd: resolve(implementationRoot, 'backend'),
      url: 'http://127.0.0.1:8080/api/books',
      reuseExistingServer: !process.env.CI,
      timeout: 120_000
    },
    {
      command: 'npm.cmd run start -- --host 127.0.0.1',
      cwd: resolve(implementationRoot, 'frontend'),
      url: 'http://127.0.0.1:4200',
      reuseExistingServer: !process.env.CI,
      timeout: 120_000
    }
  ]
});
