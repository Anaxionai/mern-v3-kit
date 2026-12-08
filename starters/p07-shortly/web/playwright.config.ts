import { defineConfig, devices } from '@playwright/test'

// The end-to-end tests for the analytics page. P11 (task 9) writes the first one, in
// tests/e2e/. Run them with: npm run e2e
// Playwright starts the page for you (npm run dev). Start Shortly's stack first
// (docker compose up -d --build --wait in shortly/): the page calls the API on 8080.
// WEB_URL changes the page's address.
const WEB_URL = process.env.WEB_URL ?? 'http://localhost:5173'

export default defineConfig({
  testDir: './tests/e2e',
  // A line per test in the terminal, and an HTML report in playwright-report/.
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL: WEB_URL,
    // Keep a trace of every failed test: npx playwright show-trace <file>
    trace: 'retain-on-failure',
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
  webServer: {
    command: 'npm run dev',
    url: WEB_URL,
    reuseExistingServer: true,
  },
})
