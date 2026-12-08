import { defineConfig, devices } from '@playwright/test'

// The end-to-end tests for RailSeat web (task 16). Run them with:
//   npm run e2e
// Playwright starts the web app for you. Start the lab's MongoDB and your
// API first (npm run dev in railseat/api/).
// WEB_URL changes the app's address; API_URL (in the test) the API's.
// https://playwright.dev/docs/test-configuration
const WEB_URL = process.env.WEB_URL ?? 'http://localhost:5173'

export default defineConfig({
  testDir: './tests/e2e',
  // One test at a time, so two tests never race for the same seat.
  workers: 1,
  // A line per test in the terminal (to paste into evidence.md), and an
  // HTML report in playwright-report/ that you open yourself.
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL: WEB_URL,
    // Keep a trace of every failed test: npx playwright show-trace <file>
    trace: 'retain-on-failure',
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
  webServer: {
    command: 'npm run dev',
    url: WEB_URL,
    reuseExistingServer: true,
  },
})
