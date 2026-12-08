// A passenger cannot open the admin page (task 13). Run it with
// SEED_PASSWORD='<your seed password>' npx playwright test

import { test } from '@playwright/test'

// TODO(task 13): go to /login, fill `Email` (asha@example.com) and `Password`
//   (process.env.SEED_PASSWORD, never typed into this file), press the button
//   `Sign in`, open /admin and expect the heading
//   `You do not have access to this page`. Then change test.skip to test.
test.skip('TODO(task 13): a passenger who opens /admin sees the forbidden page', async () => {})
