// The analytics page's end-to-end test (task 9, step 7). It uses only the UI contract's
// labels, so the same test runs against any front end that keeps them.
// Run it with `npm run e2e` in web/, with Shortly's stack up (the API on 8080).
import { expect, test } from '@playwright/test'

// The API's address; the page itself is Playwright's baseURL (WEB_URL, 5173 by default).
const API_URL = process.env.API_URL ?? 'http://localhost:8080'

test.skip('TODO(task 9): a new link shows its clicks per day', async ({ page, request }) => {
  // TODO(task 9): create a link with request.post(`${API_URL}/links`, { data: { url: ... } }),
  //   expect 201 and read its code. Optionally follow it once with request.get and
  //   { maxRedirects: 0 } (302).
  // TODO(task 9): page.goto('/'); expect the heading "Top links" (getByRole); fill the input
  //   labelled "Short code" (getByLabel) with the code; click the button "Show clicks"; expect
  //   a text starting "Clicks per day" (getByText with a regular expression).
  //   Never waitForTimeout: expect(...).toBeVisible() waits by itself.
  await page.goto('/')
  expect(await request.get(`${API_URL}/healthz`)).toBeTruthy()
})
