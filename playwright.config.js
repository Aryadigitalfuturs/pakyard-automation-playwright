const { defineConfig, devices } = require('@playwright/test');
const path = require('path');

const authFile = path.join(__dirname, 'playwright/.auth/user.json');

module.exports = defineConfig({
  testDir: './tests',

  fullyParallel: false, // 🔴 important for auth stability

  reporter: 'html',

  use: {
    baseURL: 'https://dev.pakyard.drinkpak.com',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    headless: false, // 🔴 keep false for SSO stability
  },

  projects: [
    {
      name: 'setup',
      testMatch: /auth\.setup\.js/,
    },
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
        storageState: authFile,
      },
      dependencies: ['setup'],
    },
  ],
});