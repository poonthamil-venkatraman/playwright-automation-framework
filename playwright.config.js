// @ts-check
import { defineConfig, devices } from '@playwright/test';
import path from 'path';
import fs from 'fs';
import {fileURLToPath} from 'url';

process.env.ENV ??= 'dev';

const _dirname = path.dirname(fileURLToPath(import.meta.url));
const downloadPath = path.resolve(_dirname, "reports");

if(!fs.existsSync(downloadPath)) {
  fs.mkdirSync(downloadPath, { recursive: true });
}

export default defineConfig({
  testDir: './tests/e2e/specs',
  fullyParallel: false,
  globalSetup: "./tests/e2e/utils/globalSetup.js",
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: 1,
  reporter: [
    ['html', { outputFolder: "playwright-report", open: 'never' }],
    ['junit', { outputFile: 'results.xml' }],
    ["list"]
  ],
  timeout: 600000,
  expect: {
    timeout: 10000
  },
  use: {
    baseURL: process.env.BASE_URL,
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    downloadsPath: downloadPath,
  },

  /* Configure projects for major browsers */
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },

    // {
    //   name: 'firefox',
    //   use: { ...devices['Desktop Firefox'] },
    // },

    // {
    //   name: 'webkit',
    //   use: { ...devices['Desktop Safari'] },
    // },
  ],
});

