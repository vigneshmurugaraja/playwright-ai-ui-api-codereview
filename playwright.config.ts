import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';

dotenv.config();
const baseURL = process.env.BASE_URL ?? 'https://tradingtest.stanwell.com/#/';
const isCI = !!process.env.CI;
const username = process.env.TRADE_USER;
const password = process.env.TRADE_PASS;

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: isCI,
  retries: isCI ? 1 : 0,
  workers: isCI ? 2 : undefined,
  reporter: [
    ['html', { open: 'never' }],
    ['list'],
    [
      'allure-playwright',
      {
        resultsDir: 'allure-results',
        detail: true,
        suiteTitle: true,
        environmentInfo: {
          Framework: 'Playwright + TypeScript',
          Base_URL: baseURL,
          Node_Version: process.version,
          OS: process.platform,
          CI: String(isCI),
        },
      },
    ],
  ],
  timeout: 90_000,
  expect: {
    timeout: 10_000,
  },
  use: {
    baseURL,
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    actionTimeout: 15_000,
    navigationTimeout: 30_000,
    ignoreHTTPSErrors: true,    
    testIdAttribute: 'data-testid',
    // apply httpCredentials only when both username and password are provided
    httpCredentials: username && password ? { username, password } : undefined,
          
    // launchOptions: {
    //   args: isCI 
    //     ? ['--disable-dev-shm-usage', '--no-sandbox'] 
    //     : ['--start-maximized'],
    // },
  },
  projects: [
    
    // Setup project
    //{ name: 'setup', testMatch: /.*\.setup\.ts/ },

    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
        viewport: { width: 1920, height: 1080 },
        
        // Use prepared auth state.
        //storageState: 'playwright/.auth/user.json',
      },
      //dependencies: ['setup'],
    },
    // {
    //   name: 'firefox',
    //   use: { 
    //     ...devices['Desktop Firefox'], 
    //     // Use prepared auth state.
    //     storageState: 'playwright/.auth/user.json',
    //   },
    //   dependencies: ['setup'],
    // },
    // {
    //   name: 'webkit',
    //   use: { 
    //     ...devices['Desktop Safari'],
    //     // Use prepared auth state.
    //     storageState: 'playwright/.auth/user.json',
    //   },
    //   dependencies: ['setup'],
    // },
  ],
  outputDir: 'test-results',
});
